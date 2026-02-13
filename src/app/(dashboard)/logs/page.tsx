"use client";

import { motion } from "framer-motion";
import { Search, Filter, Download } from "lucide-react";
import { useState } from "react";

const logs = [
  { id: 1, event: "Login Success", user: "Alex Morgan", ip: "192.168.1.1", time: "2023-10-25 10:30 AM", status: "Success" },
  { id: 2, event: "Update Profile", user: "Sarah Smith", ip: "192.168.1.2", time: "2023-10-25 11:15 AM", status: "Success" },
  { id: 3, event: "Failed Login", user: "Unknown", ip: "192.168.1.5", time: "2023-10-25 11:20 AM", status: "Failed" },
  { id: 4, event: "Delete User", user: "Admin", ip: "192.168.1.1", time: "2023-10-25 01:45 PM", status: "Success" },
  { id: 5, event: "System Backup", user: "System", ip: "localhost", time: "2023-10-25 02:00 AM", status: "Success" },
  { id: 6, event: "API Error", user: "System", ip: "192.168.1.10", time: "2023-10-24 09:12 PM", status: "Error" },
  { id: 7, event: "Password Reset", user: "Emily Davis", ip: "192.168.1.3", time: "2023-10-24 04:30 PM", status: "Success" },
];

export default function LogsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLogs = logs.filter(log => 
    log.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.ip.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          System Logs
        </h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-gray-700 dark:text-gray-300">
            <Download size={18} />
            <span className="hidden sm:inline">Export Logs</span>
        </button>
      </div>

      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <div className="relative flex-1 w-full sm:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search logs by event, user, or IP..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
            </div>
            <div className="flex gap-2">
                <button className="p-2 bg-gray-50 dark:bg-slate-800 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                    <Filter size={20} className="text-gray-500" />
                </button>
            </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Event</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">User</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">IP Address</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Time</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <motion.tr 
                  key={log.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50/50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4 px-4 font-medium text-gray-900 dark:text-white">{log.event}</td>
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{log.user}</td>
                  <td className="py-4 px-4 text-gray-500 font-mono text-xs">{log.ip}</td>
                  <td className="py-4 px-4 text-gray-500">{log.time}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      log.status === 'Success' 
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' 
                        : log.status === 'Failed' 
                            ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' 
                            : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
