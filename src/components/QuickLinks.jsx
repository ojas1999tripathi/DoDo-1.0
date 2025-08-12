import React from "react";
import { motion } from "framer-motion";
import { Briefcase, FileText, Calendar, Globe, Users, ClipboardList } from "lucide-react";

const links = [
  {
    name: "Google Workspace",
    url: "https://workspace.google.com/",
    icon: Globe,
    color: "bg-blue-200 text-blue-700",
  },
  {
    name: "CRM Portal",
    url: "#",
    icon: ClipboardList,
    color: "bg-green-200 text-green-700",
  },
  {
    name: "HR Portal",
    url: "#",
    icon: Users,
    color: "bg-pink-200 text-pink-700",
  },
  {
    name: "Payslips",
    url: "#",
    icon: FileText,
    color: "bg-purple-200 text-purple-700",
  },
  {
    name: "Leave Calendar",
    url: "#",
    icon: Calendar,
    color: "bg-orange-200 text-orange-700",
  },
  {
    name: "Projects",
    url: "#",
    icon: Briefcase,
    color: "bg-indigo-200 text-indigo-700",
  },
];

export default function QuickLinks() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {links.map((link) => (
        <motion.a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.08, rotate: -2 }}
          className={`flex flex-col items-center justify-center gap-2 rounded-xl shadow bg-white py-4 px-2 hover:shadow-xl transition border border-transparent hover:border-indigo-100`}
        >
          <div className={`rounded-full p-3 ${link.color} shadow`}>
            <link.icon className="w-7 h-7" />
          </div>
          <span className="font-medium text-md text-gray-700">{link.name}</span>
        </motion.a>
      ))}
    </div>
  );
}