"use client";

import { motion } from "framer-motion";
import { Bell, Check, Trash2, Filter } from "lucide-react";
import { useState } from "react";

const initialNotifications = [
  { id: 1, title: "New Order Recieved", message: "Order #1234 has been placed by Alex Morgan.", time: "2 mins ago", read: false, type: "order" },
  { id: 2, title: "System Update", message: "System maintenance scheduled for tonight at 2 AM.", time: "1 hour ago", read: false, type: "system" },
  { id: 3, title: "New User Registered", message: "Sarah Smith created a new account.", time: "4 hours ago", read: true, type: "user" },
  { id: 4, title: "Payment Failed", message: "Payment for Order #1230 failed.", time: "1 day ago", read: true, type: "alert" },
  { id: 5, title: "Server Alert", message: "CPU usage exceeded 90%.", time: "2 days ago", read: true, type: "alert" },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
            Notifications
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            You have {unreadCount} unread notifications
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={markAllAsRead}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-gray-700 dark:text-gray-300"
          >
            <Check size={18} />
            <span className="hidden sm:inline">Mark all read</span>
          </button>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex gap-2">
                {['all', 'unread', 'system', 'alert'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                            filter === f 
                                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' 
                                : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800'
                        }`}
                    >
                        {f}
                    </button>
                ))}
            </div>
        </div>

        <div className="space-y-4">
          {notifications
            .filter(n => {
                if (filter === 'all') return true;
                if (filter === 'unread') return !n.read;
                return n.type === filter;
            })
            .map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`flex items-start gap-4 p-4 rounded-xl transition-colors ${
                notification.read 
                  ? 'bg-transparent text-gray-500 dark:text-gray-400' 
                  : 'bg-indigo-50/50 dark:bg-indigo-900/10 text-gray-900 dark:text-white'
              }`}
            >
              <div className={`mt-1 p-2 rounded-full ${
                notification.read ? 'bg-gray-100 dark:bg-slate-800 text-gray-400' : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600'
              }`}>
                <Bell size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                    <div>
                        <h4 className={`font-semibold ${notification.read ? 'font-medium' : 'font-bold'}`}>
                            {notification.title}
                        </h4>
                        <p className="text-sm mt-1 opacity-90">{notification.message}</p>
                    </div>
                    <span className="text-xs opacity-60 ml-4 whitespace-nowrap">{notification.time}</span>
                </div>
              </div>
              <button 
                onClick={() => deleteNotification(notification.id)}
                className="p-2 hover:bg-gray-200/50 dark:hover:bg-slate-700/50 rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
          
          {notifications.length === 0 && (
            <div className="text-center py-12 text-gray-500">
                <Bell size={48} className="mx-auto mb-4 opacity-20" />
                <p>No notifications found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
