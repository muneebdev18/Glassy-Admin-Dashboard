"use client";

import { motion } from "framer-motion";
import { User, ShoppingCart, AlertCircle, CheckCircle2 } from "lucide-react";

const activities = [
  {
    id: 1,
    user: "Alex Morgan",
    action: "New Order Placed",
    time: "2 mins ago",
    icon: ShoppingCart,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  },
  {
    id: 2,
    user: "Sarah Smith",
    action: "Account Verified",
    time: "1 hour ago",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  },
  {
    id: 3,
    user: "System",
    action: "Server Update",
    time: "4 hours ago",
    icon: AlertCircle,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  },
  {
    id: 4,
    user: "Mike Johnson",
    action: "New User Registered",
    time: "5 hours ago",
    icon: User,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  },
];

export function RecentActivity() {
  return (
    <div className="glass-card p-6 h-full">
      <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">Recent Activity</h3>
      
      <div className="space-y-6">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4">
            <div className={`p-2 rounded-full ${activity.color} shrink-0`}>
              <activity.icon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {activity.action}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                by {activity.user}
              </p>
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap">
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
