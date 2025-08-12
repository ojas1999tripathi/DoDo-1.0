import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Search, Bot, Bell, Menu } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import logo from "../assets/dodo-logo.svg"; // Replace with your actual logo

export default function Navbar({ onAIChatOpen, onNotificationsOpen }) {
  const [search, setSearch] = useState("");
  return (
    <nav className="w-full px-6 py-3 flex items-center justify-between bg-gradient-to-r from-pink-200 via-blue-100 to-purple-200 shadow-md sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <img src={logo} alt="DoDo Dashboard" className="w-10 h-10" />
        <span className="font-bold text-2xl text-indigo-700 tracking-wide">DoDo Dashboard</span>
        <div className="hidden md:flex gap-6 ml-8">
          <a href="/dashboard" className="hover:text-indigo-600 font-medium transition">Dashboard</a>
          <a href="/tasks" className="hover:text-indigo-600 font-medium transition">Tasks</a>
          <a href="/reports" className="hover:text-indigo-600 font-medium transition">Reports</a>
          <a href="/settings" className="hover:text-indigo-600 font-medium transition">Settings</a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative md:block hidden">
          <input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="rounded-full pl-10 pr-4 py-2 bg-white shadow focus:outline-none focus:ring-2 focus:ring-indigo-300 transition w-52"
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          aria-label="Open notifications"
          className="relative"
          onClick={onNotificationsOpen}
        >
          <Bell className="w-6 h-6 text-indigo-700 hover:text-pink-500 transition" />
          {/* Notification dot example */}
          <span className="absolute top-0 right-0 inline-block w-2 h-2 bg-pink-400 rounded-full"></span>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          aria-label="Open AI chat"
          className="rounded-full bg-indigo-100 p-2 hover:bg-indigo-200 transition"
          onClick={onAIChatOpen}
        >
          <Bot className="w-6 h-6 text-purple-600" />
        </motion.button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-2 rounded-full bg-gradient-to-br from-indigo-300 to-pink-200 p-1 border-2 border-indigo-100 shadow hover:scale-105 transition">
              <User className="w-7 h-7 text-indigo-800" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white shadow-lg rounded-xl mt-2">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="md:hidden ml-2">
          <Menu className="w-7 h-7 text-indigo-700" />
        </div>
      </div>
    </nav>
  );
}