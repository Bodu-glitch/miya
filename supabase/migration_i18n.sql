-- ==============================================================================
-- MIYA GROUP — i18n Migration (VI / EN / JP) for Milestones & Vouchers
-- Run once in Supabase Dashboard -> SQL Editor
-- ==============================================================================

alter table public.point_milestones
  add column if not exists title_en text,
  add column if not exists title_jp text,
  add column if not exists reward_description_en text,
  add column if not exists reward_description_jp text;

alter table public.vouchers
  add column if not exists title_en text,
  add column if not exists title_jp text,
  add column if not exists description_en text,
  add column if not exists description_jp text,
  add column if not exists image_url text;

-- Update lookup_member_by_phone RPC to also return EN & JP voucher fields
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
        'title_en', v.title_en,
        'title_jp', v.title_jp,
        'description', v.description,
        'description_en', v.description_en,
        'description_jp', v.description_jp,
        'type', v.type,
        'points_cost', v.points_cost,
        'milestone_points', v.milestone_points,
        'valid_from', v.valid_from,
        'valid_until', v.valid_until,
        'image_url', v.image_url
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

-- Backfill EN & JP translations for default milestones
update public.point_milestones set
  title_en = coalesce(title_en, 'First Step Tier'),
  title_jp = coalesce(title_jp, '初級ステージ'),
  reward_description_en = coalesce(reward_description_en, 'Complimentary 100,000 VND voucher for bills from 500,000 VND across all 5 restaurants'),
  reward_description_jp = coalesce(reward_description_jp, '全5店舗で500,000ドン以上のお会計に使える100,000ドン割引券を進呈')
where points_required = 100;

update public.point_milestones set
  title_en = coalesce(title_en, 'Loyal Guest Tier'),
  title_jp = coalesce(title_jp, 'ご縁ステージ'),
  reward_description_en = coalesce(reward_description_en, 'Complimentary 250,000 VND voucher or 1 curated chilled Sake carafe'),
  reward_description_jp = coalesce(reward_description_jp, '250,000ドン割引券または厳選冷酒1本を進呈')
where points_required = 300;

update public.point_milestones set
  title_en = coalesce(title_en, 'Appreciation Tier'),
  title_jp = coalesce(title_jp, '雅ステージ'),
  reward_description_en = coalesce(reward_description_en, 'Complimentary 500,000 VND dining voucher for your table at Miya Group'),
  reward_description_jp = coalesce(reward_description_jp, 'Miya Groupでのご会食に使える500,000ドンお食事券を進呈')
where points_required = 600;

update public.point_milestones set
  title_en = coalesce(title_en, 'Grand Connoisseur Tier'),
  title_jp = coalesce(title_jp, '極ステージ'),
  reward_description_en = coalesce(reward_description_en, 'Special Omakase / Wagyu dining voucher worth 1,200,000 VND'),
  reward_description_jp = coalesce(reward_description_jp, '1,200,000ドン相当の特別おまかせ・和牛お食事券を進呈')
where points_required = 1200;

-- Backfill EN & JP translations for default vouchers
update public.vouchers set
  title_en = coalesce(title_en, '100-Point Milestone — 100,000 VND Off'),
  title_jp = coalesce(title_jp, '100ポイント達成特典 — 100,000ドン割引'),
  description_en = coalesce(description_en, 'Automatically unlocked at 100 points. Valid across all 5 Miya Group restaurants.'),
  description_jp = coalesce(description_jp, '100ポイント達成時に自動付与。Miya Group全5店舗でご利用いただけます。')
where code = 'MIYA-M100';

update public.vouchers set
  title_en = coalesce(title_en, '300-Point Milestone — 250,000 VND Off'),
  title_jp = coalesce(title_jp, '300ポイント達成特典 — 250,000ドン割引'),
  description_en = coalesce(description_en, 'Automatically unlocked at 300 points. Valid on any bill.'),
  description_jp = coalesce(description_jp, '300ポイント達成時に自動付与。お会計金額に関わらずご利用いただけます。')
where code = 'MIYA-M300';

update public.vouchers set
  title_en = coalesce(title_en, 'Redeem 50 Points — 1 Complimentary Sake / Highball'),
  title_jp = coalesce(title_jp, '50ポイント交換 — 日本酒またはハイボール1杯進呈'),
  description_en = coalesce(description_en, 'Staff redeems points and serves directly at your table in one step.'),
  description_jp = coalesce(description_jp, 'スタッフがポイントを差し引き、その場で1杯ご提供いたします。')
where code = 'MIYA-SAKE50';

update public.vouchers set
  title_en = coalesce(title_en, 'Redeem 120 Points — Instant 150,000 VND Off'),
  title_jp = coalesce(title_jp, '120ポイント交換 — 150,000ドン即時割引'),
  description_en = coalesce(description_en, 'Staff deducts 120 points and applies the discount directly to your bill.'),
  description_jp = coalesce(description_jp, '120ポイントを差し引き、お会計から150,000ドンを即時割引いたします。')
where code = 'MIYA-OFF150';

update public.vouchers set
  title_en = coalesce(title_en, 'Redeem 300 Points — Special Sashimi / Wagyu Platter'),
  title_jp = coalesce(title_jp, '300ポイント交換 — 特選刺身または和牛盛り合わせ'),
  description_en = coalesce(description_en, 'Redeemable directly across all 5 Miya Group branches.'),
  description_jp = coalesce(description_jp, 'Miya Group全5店舗で直接ポイント交換いただけます。')
where code = 'MIYA-WAGYU300';
