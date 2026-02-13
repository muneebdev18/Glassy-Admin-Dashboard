"use client";

import { UserTable } from "@/components/users/UserTable";
import { UserModal } from "@/components/users/UserModal";
import { DeleteConfirmation } from "@/components/users/DeleteConfirmation";
import { Plus } from "lucide-react";
import { useState } from "react";

const initialUsers = [
  { id: 1, name: "Alex Morgan", email: "alex@example.com", role: "Admin", status: "Active", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  { id: 2, name: "Sarah Smith", email: "sarah@example.com", role: "Editor", status: "Active", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
  { id: 3, name: "Mike Johnson", email: "mike@example.com", role: "Viewer", status: "Inactive", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike" },
  { id: 4, name: "Emily Davis", email: "emily@example.com", role: "Admin", status: "Active", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" },
  { id: 5, name: "Chris Wilson", email: "chris@example.com", role: "Editor", status: "Active", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chris" },
];

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const handleCreateUser = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (user: any) => {
    setSelectedUser(user);
    setIsDeleteOpen(true);
  };

  const handleSaveUser = (userData: any) => {
    if (selectedUser) {
      // Edit
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...userData } : u));
    } else {
      // Create
      const newUser = {
        ...userData,
        id: users.length + 1,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`
      };
      setUsers([...users, newUser]);
    }
  };

  const confirmDelete = () => {
    if (selectedUser) {
      setUsers(users.filter(u => u.id !== selectedUser.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          User Management
        </h1>
        <button 
          onClick={handleCreateUser}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/30 transition-all"
        >
          <Plus size={20} />
          <span>Add User</span>
        </button>
      </div>

      <UserTable 
        users={users} 
        onEdit={handleEditUser} 
        onDelete={handleDeleteUser} 
      />

      <UserModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        user={selectedUser} 
        onSave={handleSaveUser} 
      />

      <DeleteConfirmation 
        isOpen={isDeleteOpen} 
        onClose={() => setIsDeleteOpen(false)} 
        onConfirm={confirmDelete}
        itemName={selectedUser?.name || "User"} 
      />
    </div>
  );
}
