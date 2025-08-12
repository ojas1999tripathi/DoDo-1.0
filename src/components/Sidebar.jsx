import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, ListChecks, BarChart3, Settings, ChevronLeft, ChevronRight, Smile, Users
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Tasks", href: "/tasks", icon: ListChecks },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Team", href: "/team", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState(window.location.pathname);

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, type: "spring" }}
      className="h-screen bg-white shadow-lg fixed left-0 top-0 z-30 flex flex-col"
    >
      <div className="flex items-center justify-between h-16 px-4">
        <Smile className="text-pink-400 w-8 h-8" />
        {!collapsed && <span className="text-lg font-bold text-indigo-700 ml-2">Menu</span>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-full hover:bg-indigo-100 p-1 ml-auto transition"
        >
          {collapsed ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
        </button>
      </div>
      <nav className="flex-1 flex flex-col gap-2 mt-4">
        {navItems.map(({ name, href, icon: Icon }) => (
          <a
            key={name}
            href={href}
            onClick={() => setActive(href)}
            className={clsx(
              "flex items-center gap-3 px-3 py-2 rounded-l-full cursor-pointer mx-2 font-medium group transition-all",
              active === href
                ? "bg-indigo-100 text-indigo-700"
                : "text-gray-500 hover:bg-pink-50 hover:text-indigo-600"
            )}
            style={{ minWidth: collapsed ? "48px" : "180px" }}
          >
            <Icon className="w-6 h-6" />
            {!collapsed && <span className="transition-opacity">{name}</span>}
          </a>
        ))}
      </nav>
      <div className="mt-auto mb-6 flex items-center justify-center">
        {!collapsed && <span className="text-xs text-gray-400">Powered by DoDo 🦤</span>}
      </div>
    </motion.aside>
  );
}