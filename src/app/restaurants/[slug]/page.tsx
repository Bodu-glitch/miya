import React from "react";
import { notFound } from "next/navigation";
import { RESTAURANTS, getRestaurantBySlug } from "@/data/restaurants";
import { RestaurantDetailView } from "@/components/RestaurantDetailView";

export function generateStaticParams() {
  return RESTAURANTS.map((r) => ({ slug: r.slug }));
}

export default async function RestaurantDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);
  if (!restaurant) {
    notFound();
  }
  return <RestaurantDetailView slug={restaurant.slug} />;
}
