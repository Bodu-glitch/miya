-- ==============================================================================
-- MIYA GROUP — Loyalty, Milestones, Vouchers & Staff/Manager RBAC Schema
-- Run this entire script once in Supabase Dashboard -> SQL Editor
-- ==============================================================================

-- 1. Staff & Manager Profiles (linked to Supabase Auth users)
create table if not exists public.staff_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null check (role in ('staff', 'manager')),
  branch_slug text,
  created_at timestamptz not null default now()
);

-- 2. Loyalty Global Settings (singleton row id = 1)
create table if not exists public.loyalty_settings (
  id int primary key default 1 check (id = 1),
  vnd_per_point int not null default 10000 check (vnd_per_point > 0),
  updated_at timestamptz not null default now()
);

insert into public.loyalty_settings (id, vnd_per_point)
values (1, 10000)
on conflict (id) do nothing;

-- 3. Point Milestones (Manager-managed, Customer-viewable)
create table if not exists public.point_milestones (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  points_required int not null check (points_required > 0),
  reward_description text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Vouchers Catalog (Manager-managed, Customer-viewable)
create table if not exists public.vouchers (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text not null,
  type text not null check (type in ('milestone', 'redeemable')),
  points_cost int not null default 0 check (points_cost >= 0),
  milestone_points int check (milestone_points is null or milestone_points > 0),
  valid_from timestamptz not null default now(),
  valid_until timestamptz not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Customers / Members (No login account required — created by Staff/Manager using Phone + Name)
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  phone text not null unique,
  full_name text not null,
  points int not null default 0 check (points >= 0),
  lifetime_points int not null default 0 check (lifetime_points >= 0),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Member Vouchers (Auto-granted on milestone OR redeemed & used immediately)
create table if not exists public.member_vouchers (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  voucher_id uuid not null references public.vouchers(id) on delete cascade,
  status text not null check (status in ('available', 'used')) default 'available',
  source text not null check (source in ('milestone_auto', 'instant_redeem', 'redeemed')),
  points_deducted int not null default 0,
  used_at timestamptz,
  handled_by uuid references auth.users(id),
  branch_slug text,
  created_at timestamptz not null default now()
);

-- 7. Point Transaction Ledger
create table if not exists public.point_transactions (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  branch_slug text not null,
  bill_amount_vnd int not null default 0,
  points_delta int not null,
  action_type text not null check (action_type in ('earn', 'use_voucher', 'instant_redeem_use')),
  note text,
  handled_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- ==============================================================================
-- RBAC Helper Functions
-- ==============================================================================
create or replace function public.is_staff_or_manager()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.staff_profiles
    where id = auth.uid() and role in ('staff', 'manager')
  );
$$;

create or replace function public.is_manager()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.staff_profiles
    where id = auth.uid() and role = 'manager'
  );
$$;

-- Safe public read-only lookup for a single customer by exact phone number
create or replace function public.lookup_member_by_phone(p_phone text)
returns jsonb
language plpgsql
security definer
as $$
declare
  v_member record;
  v_vouchers jsonb;
begin
  select id, phone, full_name, points, lifetime_points, created_at
  into v_member
  from public.members
  where regexp_replace(phone, '\D', '', 'g') = regexp_replace(p_phone, '\D', '', 'g')
  limit 1;

  if not found then
    return null;
  end if;

  select coalesce(jsonb_agg(
    jsonb_build_object(
      'id', mv.id,
      'voucher_id', mv.voucher_id,
      'status', mv.status,
      'source', mv.source,
      'points_deducted', mv.points_deducted,
      'used_at', mv.used_at,
      'created_at', mv.created_at,
      'voucher', jsonb_build_object(
        'id', v.id,
        'code', v.code,
        'title', v.title,
        'description', v.description,
        'type', v.type,
        'points_cost', v.points_cost,
        'milestone_points', v.milestone_points,
        'valid_from', v.valid_from,
        'valid_until', v.valid_until
      )
    ) order by mv.created_at desc
  ), '[]'::jsonb)
  into v_vouchers
  from public.member_vouchers mv
  join public.vouchers v on v.id = mv.voucher_id
  where mv.member_id = v_member.id;

  return jsonb_build_object(
    'id', v_member.id,
    'phone', v_member.phone,
    'full_name', v_member.full_name,
    'points', v_member.points,
    'lifetime_points', v_member.lifetime_points,
    'created_at', v_member.created_at,
    'member_vouchers', v_vouchers
  );
end;
$$;

-- ==============================================================================
-- Row Level Security (RLS)
-- ==============================================================================
alter table public.staff_profiles enable row level security;
alter table public.loyalty_settings enable row level security;
alter table public.point_milestones enable row level security;
alter table public.vouchers enable row level security;
alter table public.members enable row level security;
alter table public.member_vouchers enable row level security;
alter table public.point_transactions enable row level security;

-- staff_profiles: user sees own profile; manager sees all
drop policy if exists "staff_profiles_select" on public.staff_profiles;
create policy "staff_profiles_select" on public.staff_profiles
  for select using (auth.uid() = id or public.is_manager());

drop policy if exists "staff_profiles_manager_write" on public.staff_profiles;
create policy "staff_profiles_manager_write" on public.staff_profiles
  for all using (public.is_manager()) with check (public.is_manager());

-- loyalty_settings: everyone can read; ONLY manager can update
drop policy if exists "loyalty_settings_read" on public.loyalty_settings;
create policy "loyalty_settings_read" on public.loyalty_settings
  for select using (true);

drop policy if exists "loyalty_settings_manager_write" on public.loyalty_settings;
create policy "loyalty_settings_manager_write" on public.loyalty_settings
  for all using (public.is_manager()) with check (public.is_manager());

-- point_milestones: everyone can read; ONLY manager can insert/update/delete
drop policy if exists "milestones_read" on public.point_milestones;
create policy "milestones_read" on public.point_milestones
  for select using (true);

drop policy if exists "milestones_manager_write" on public.point_milestones;
create policy "milestones_manager_write" on public.point_milestones
  for all using (public.is_manager()) with check (public.is_manager());

-- vouchers: everyone can read; ONLY manager can insert/update/delete
drop policy if exists "vouchers_read" on public.vouchers;
create policy "vouchers_read" on public.vouchers
  for select using (true);

drop policy if exists "vouchers_manager_write" on public.vouchers;
create policy "vouchers_manager_write" on public.vouchers
  for all using (public.is_manager()) with check (public.is_manager());

-- members, member_vouchers, point_transactions: staff & manager full operational access
drop policy if exists "members_staff_all" on public.members;
create policy "members_staff_all" on public.members
  for all using (public.is_staff_or_manager()) with check (public.is_staff_or_manager());

drop policy if exists "member_vouchers_staff_all" on public.member_vouchers;
create policy "member_vouchers_staff_all" on public.member_vouchers
  for all using (public.is_staff_or_manager()) with check (public.is_staff_or_manager());

drop policy if exists "point_transactions_staff_all" on public.point_transactions;
create policy "point_transactions_staff_all" on public.point_transactions
  for all using (public.is_staff_or_manager()) with check (public.is_staff_or_manager());

-- ==============================================================================
-- Seed Default Milestones & Vouchers (Safe to re-run)
-- ==============================================================================
insert into public.point_milestones (title, points_required, reward_description, sort_order)
select * from (values
  ('Mốc Khởi Đầu', 100, 'Tặng Voucher Giảm 100.000đ cho hóa đơn từ 500.000đ tại cả 5 nhà hàng', 1),
  ('Mốc Thân Thiết', 300, 'Tặng Voucher Giảm 250.000đ hoặc 1 bình Sake lạnh tuyển chọn', 2),
  ('Mốc Tri Ân', 600, 'Tặng Voucher Giảm 500.000đ cho bàn tiệc tại Miya Group', 3),
  ('Mốc Thượng Khách', 1200, 'Tặng Voucher Omakase / Wagyu đặc biệt trị giá 1.200.000đ', 4)
) as v(title, points_required, reward_description, sort_order)
where not exists (select 1 from public.point_milestones limit 1);

insert into public.vouchers (code, title, description, type, points_cost, milestone_points, valid_from, valid_until)
values
  ('MIYA-M100', 'Voucher Mốc 100 Điểm — Giảm 100.000đ', 'Tự động mở khóa khi đạt mốc 100 điểm. Áp dụng tại cả 5 nhà hàng Miya Group.', 'milestone', 50, 100, now(), now() + interval '180 days'),
  ('MIYA-M300', 'Voucher Mốc 300 Điểm — Giảm 250.000đ', 'Tự động mở khóa khi đạt mốc 300 điểm. Áp dụng cho hóa đơn bất kỳ.', 'milestone', 100, 300, now(), now() + interval '180 days'),
  ('MIYA-SAKE50', 'Đổi 50 Điểm — Tặng 1 Ly Sake / Highball', 'Nhân viên đổi điểm và phục vụ trực tiếp ngay tại bàn.', 'redeemable', 50, null, now(), now() + interval '180 days'),
  ('MIYA-OFF150', 'Đổi 120 Điểm — Giảm Trực Tiếp 150.000đ', 'Nhân viên trừ 120 điểm và áp dụng giảm ngay trên hóa đơn.', 'redeemable', 120, null, now(), now() + interval '180 days'),
  ('MIYA-WAGYU300', 'Đổi 300 Điểm — Tặng Phần Sashimi / Wagyu Đặc Biệt', 'Áp dụng đổi trực tiếp tại cả 5 chi nhánh Miya Group.', 'redeemable', 300, null, now(), now() + interval '180 days')
on conflict (code) do nothing;

-- ==============================================================================
-- AFTER CREATING USERS IN SUPABASE AUTH (Authentication -> Users):
-- Run the following SQL replacing the UUIDs with your real Auth User IDs:
--
-- insert into public.staff_profiles (id, email, full_name, role) values
--   ('<MANAGER_AUTH_UID>', 'manager@miyagroup.vn', 'Quản Lý Miya Group', 'manager'),
--   ('<STAFF_AUTH_UID>',   'staff@miyagroup.vn',   'Nhân Viên Miya Group', 'staff');
-- ==============================================================================
