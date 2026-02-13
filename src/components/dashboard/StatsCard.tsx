"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";
import { clsx } from "clsx";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ElementType;
  className?: string; // Allow custom colors/styles
}

export function StatsCard({ title, value, change, isPositive, icon: Icon, className }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={clsx(
        "glass-card p-6 relative overflow-hidden", 
        className
      )}
    >
      <div className="flex items-start justify-between z-10 relative">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{title}</p>
          <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
            {value}
          </h3>
        </div>
        <div className="p-3 bg-white/50 dark:bg-white/10 rounded-xl backdrop-blur-md shadow-sm">
          <Icon size={24} className="text-indigo-600 dark:text-indigo-400" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-2">
        <span 
          className={clsx(
            "flex items-center text-xs font-semibold px-2 py-1 rounded-full",
            isPositive 
              ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" 
              : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
          )}
        >
          {isPositive ? <ArrowUp size={12} className="mr-1" /> : <ArrowDown size={12} className="mr-1" />}
          {change}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">vs last month</span>
      </div>

      {/* Decorative background blob */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/0 rounded-full blur-2xl pointer-events-none" />
    </motion.div>
  );
}
