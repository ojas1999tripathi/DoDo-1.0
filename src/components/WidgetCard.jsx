import React from "react";
import { motion } from "framer-motion";

export default function WidgetCard({ title, icon: Icon, children, color = "from-pink-200 to-indigo-100" }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, boxShadow: "0 4px 32px 0 rgba(180, 110, 255, 0.09)" }}
      className={`bg-gradient-to-br ${color} rounded-2xl p-5 shadow-md min-w-[220px] flex flex-col gap-3 transition`}
    >
      <div className="flex items-center gap-3 mb-2">
        {Icon && <Icon className="w-7 h-7 text-indigo-700" />}
        <span className="text-lg font-bold text-indigo-800">{title}</span>
      </div>
      <div className="flex-1">{children}</div>
    </motion.div>
  );
}