"use client";

import { Users, DollarSign, ShoppingCart, Activity } from "lucide-react";
import { StatsCard } from "./StatsCard";

const statsData = [
  { title: "Total Users", value: "12,345", change: "12%", isPositive: true, icon: Users },
  { title: "Total Revenue", value: "$45,231", change: "8%", isPositive: true, icon: DollarSign },
  { title: "New Orders", value: "1,203", change: "5%", isPositive: false, icon: ShoppingCart },
  { title: "Active Sessions", value: "543", change: "24%", isPositive: true, icon: Activity },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <StatsCard key={index} {...stat} className="delay-[index * 100}ms" />
      ))}
    </div>
  );
}
