import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AIChatBox from "../components/AIChatBox";
import NotificationsPanel from "../components/NotificationsPanel";
import { motion } from "framer-motion";
import { ListChecks, CheckCircle, Clock, Sparkles } from "lucide-react";

const TASKS = [
  { id: 1, title: "Update CRM records", status: "in-progress" },
  { id: 2, title: "Submit weekly report", status: "pending" },
  { id: 3, title: "Design team retro slides", status: "done" },
  { id: 4, title: "Review expense claims", status: "pending" },
];

export default function Tasks() {
  const [aiOpen, setAIOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const aiSuggestions = [
    "Schedule a break after 3 tasks! 😊",
    "Prioritize urgent tasks first.",
    "Need help? Ask DoDo AI for a summary.",
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      <Sidebar />
      <div className="ml-[72px] md:ml-[240px] flex-1 flex flex-col min-h-screen">
        <Navbar onAIChatOpen={() => setAIOpen(true)} onNotificationsOpen={() => setNotifOpen(true)} />
        <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
        <AIChatBox open={aiOpen} onClose={() => setAIOpen(false)} />
        <main className="p-8">
          <div className="flex items-center gap-2 mb-4">
            <ListChecks className="w-7 h-7 text-indigo-700" />
            <h1 className="text-2xl font-bold text-indigo-900">Your Tasks</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-pink-500" />
                <span className="text-md font-medium text-indigo-700">AI Suggestions</span>
              </div>
              <ul className="space-y-2">
                {aiSuggestions.map((s, i) => (
                  <li key={i} className="bg-indigo-50 rounded-xl px-4 py-2 text-gray-700">
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <div className="mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-700" />
                <span className="text-md font-medium text-indigo-700">Today's Tasks</span>
              </div>
              <ul className="space-y-4">
                {TASKS.map(task => (
                  <li
                    key={task.id}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl border transition
                    ${
                      task.status === "done"
                        ? "bg-green-100 border-green-200 text-green-700 line-through"
                        : task.status === "in-progress"
                        ? "bg-yellow-100 border-yellow-200 text-yellow-700"
                        : "bg-indigo-50 border-indigo-100 text-indigo-700"
                    }`}
                  >
                    {task.status === "done" ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <ListChecks className="w-5 h-5 text-indigo-600" />
                    )}
                    <span>{task.title}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}