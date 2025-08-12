import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AIChatBox from "../components/AIChatBox";
import NotificationsPanel from "../components/NotificationsPanel";
import { FunBarGraph, FunDonutGraph } from "../components/FunGraph";
import { BarChart3, Bot } from "lucide-react";
import { motion } from "framer-motion";

const aiInsights = [
  "You completed 88% of your planned tasks this week! 🚀",
  "Most productive day: Friday (9 tasks done).",
  "AI Suggestion: Try scheduling focus blocks on Tuesdays and Thursdays.",
];

export default function Reports() {
  const [aiOpen, setAIOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      <Sidebar />
      <div className="ml-[72px] md:ml-[240px] flex-1 flex flex-col min-h-screen">
        <Navbar onAIChatOpen={() => setAIOpen(true)} onNotificationsOpen={() => setNotifOpen(true)} />
        <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
        <AIChatBox open={aiOpen} onClose={() => setAIOpen(false)} />
        <main className="p-8">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-7 h-7 text-indigo-700" />
            <h1 className="text-2xl font-bold text-indigo-900">Reports & Insights</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <span className="text-lg font-bold text-indigo-700 mb-4 block">Weekly Productivity</span>
              <FunBarGraph />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <span className="text-lg font-bold text-pink-500 mb-4 block">Task Status Breakdown</span>
              <FunDonutGraph />
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 bg-indigo-50 rounded-2xl p-6 shadow-md max-w-xl"
          >
            <div className="flex items-center gap-2 mb-2">
              <Bot className="w-5 h-5 text-purple-600" />
              <span className="font-bold text-md text-indigo-800">AI-generated Insights</span>
            </div>
            <ul className="list-disc ml-6 text-gray-800 space-y-2">
              {aiInsights.map((ins, i) => (
                <li key={i}>{ins}</li>
              ))}
            </ul>
          </motion.div>
        </main>
      </div>
    </div>
  );
}