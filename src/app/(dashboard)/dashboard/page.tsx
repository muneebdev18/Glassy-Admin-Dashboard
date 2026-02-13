"use client";

import { StatsCards } from "@/components/dashboard/StatsCards";
import { AnalyticsChart } from "@/components/dashboard/AnalyticsChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          Dashboard Overview
        </h1>
        <div className="flex gap-2">
            <span className="px-3 py-1 bg-white dark:bg-slate-800 rounded-lg text-sm font-medium text-gray-500 shadow-sm border border-gray-100 dark:border-gray-700">
                Last updated: Just now
            </span>
        </div>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
