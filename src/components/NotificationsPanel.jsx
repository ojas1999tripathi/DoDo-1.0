import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Megaphone, Bot } from "lucide-react";

const DUMMY_NOTIFICATIONS = [
  {
    type: "announcement",
    title: "🎉 Team outing this Friday!",
    desc: "Join us for a fun team building event. RSVP by Wednesday.",
    time: "2h ago",
  },
  {
    type: "update",
    title: "New HR Policy Update",
    desc: "Check out the updated leave policy in the HR portal.",
    time: "4h ago",
  },
  {
    type: "ai-summary",
    title: "AI: Today's Highlights",
    desc: "3 tasks completed, 2 new tasks assigned, 1 announcement.",
    time: "now",
  },
];

export default function NotificationsPanel({ open, onClose }) {
  if (!open) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 120 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 120 }}
        transition={{ duration: 0.25 }}
        className="fixed top-0 right-0 h-full w-[340px] max-w-[98vw] bg-white shadow-2xl z-50 flex flex-col"
      >
        <div className="flex items-center bg-gradient-to-r from-pink-200 via-blue-100 to-purple-100 px-5 py-4">
          <Megaphone className="w-6 h-6 text-pink-600 mr-2" />
          <span className="font-semibold text-indigo-800 text-lg">Notifications</span>
          <button className="ml-auto rounded-full hover:bg-indigo-100 p-1 transition" onClick={onClose}>
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="flex-1 px-4 pt-3 pb-6 overflow-y-auto">
          {DUMMY_NOTIFICATIONS.map((n, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              className="mb-5 last:mb-0 bg-indigo-50 rounded-lg p-4 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-2">
                {n.type === "ai-summary" ? (
                  <Bot className="w-5 h-5 text-purple-600" />
                ) : (
                  <Megaphone className="w-5 h-5 text-pink-600" />
                )}
                <span className="text-md font-semibold">{n.title}</span>
                <span className="ml-auto text-xs text-gray-400">{n.time}</span>
              </div>
              <div className="text-sm text-gray-700">{n.desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}