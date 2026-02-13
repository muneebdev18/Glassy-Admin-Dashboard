"use client";

import { motion } from "framer-motion";
import { Moon, Sun, Bell, Lock, Shield, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = theme === 'dark';

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
        Settings
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appearance */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-lg">
                <Eye size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Appearance</h2>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl">
            <div className="flex items-center gap-3">
                {isDark ? <Moon size={20} className="text-indigo-500" /> : <Sun size={20} className="text-amber-500" />}
                <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Dark Mode</h3>
                    <p className="text-sm text-gray-500">Toggle dark theme</p>
                </div>
            </div>
            <div 
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className={`w-14 h-7 rounded-full p-1 cursor-pointer transition-colors ${isDark ? 'bg-indigo-600' : 'bg-gray-300'}`}
            >
                <motion.div 
                    layout 
                    className="w-5 h-5 bg-white rounded-full shadow-md"
                    animate={{ x: isDark ? 28 : 0 }}
                />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-lg">
                <Bell size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl">
                <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Email Notifications</h3>
                    <p className="text-sm text-gray-500">Receive daily summaries</p>
                </div>
                <div 
                    onClick={() => setEmailNotifs(!emailNotifs)}
                    className={`w-14 h-7 rounded-full p-1 cursor-pointer transition-colors ${emailNotifs ? 'bg-indigo-600' : 'bg-gray-300'}`}
                >
                    <motion.div layout className="w-5 h-5 bg-white rounded-full shadow-md" animate={{ x: emailNotifs ? 28 : 0 }} />
                </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl">
                <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Push Notifications</h3>
                    <p className="text-sm text-gray-500">Real-time alerts</p>
                </div>
                <div 
                    onClick={() => setPushNotifs(!pushNotifs)}
                    className={`w-14 h-7 rounded-full p-1 cursor-pointer transition-colors ${pushNotifs ? 'bg-indigo-600' : 'bg-gray-300'}`}
                >
                    <motion.div layout className="w-5 h-5 bg-white rounded-full shadow-md" animate={{ x: pushNotifs ? 28 : 0 }} />
                </div>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="glass-card p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-lg">
                <Shield size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Security</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl">
                <div className="flex items-center gap-3">
                    <Lock size={20} className="text-gray-500" />
                    <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Change Password</h3>
                        <p className="text-sm text-gray-500">Update your account password</p>
                    </div>
                </div>
                <button className="px-4 py-2 bg-white dark:bg-slate-700 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors text-sm font-medium">
                    Update
                </button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl">
                <div className="flex items-center gap-3">
                    <Shield size={20} className="text-gray-500" />
                    <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                        <p className="text-sm text-gray-500">Add an extra layer of security</p>
                    </div>
                </div>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium shadow-lg shadow-indigo-500/20">
                    Enable
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
