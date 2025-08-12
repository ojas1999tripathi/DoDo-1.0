import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import WidgetCard from "../components/WidgetCard";
import QuickLinks from "../components/QuickLinks";
import AIChatBox from "../components/AIChatBox";
import NotificationsPanel from "../components/NotificationsPanel";
import { FunBarGraph, FunDonutGraph } from "../components/FunGraph";
import { ListChecks, Clock, Smile, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [aiOpen, setAIOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      <Sidebar />
      <div className="ml-[72px] md:ml-[240px] flex-1 flex flex-col min-h-screen">
        <Navbar onAIChatOpen={() => setAIOpen(true)} onNotificationsOpen={() => setNotifOpen(true)} />
        <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
        <AIChatBox open={aiOpen} onClose={() => setAIOpen(false)} />

        <main className="p-6 flex flex-col gap-6">
          {/* Widgets */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <WidgetCard title="Your Tasks" icon={ListChecks}>
              <div className="text-3xl font-bold mb-2">8</div>
              <div className="text-sm text-gray-500">Tasks for today</div>
            </WidgetCard>
            <WidgetCard title="Hours Worked" icon={Clock} color="from-indigo-100 to-blue-200">
              <div className="text-3xl font-bold mb-2">6.5</div>
              <div className="text-sm text-gray-500">Logged today</div>
            </WidgetCard>
            <WidgetCard title="Kudos" icon={Smile} color="from-pink-100 to-yellow-100">
              <div className="text-3xl font-bold mb-2">3</div>
              <div className="text-sm text-gray-500">Shoutouts received</div>
            </WidgetCard>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-6 h-6 text-indigo-700" />
                <span className="font-bold text-lg text-indigo-700">Weekly Productivity</span>
              </div>
              <FunBarGraph />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <div className="flex items-center gap-2 mb-2">
                <Smile className="w-6 h-6 text-pink-500" />
                <span className="font-bold text-lg text-pink-500">Task Status</span>
              </div>
              <FunDonutGraph />
            </motion.div>
          </section>

          {/* Quick Links + AI Chat shortcut */}
          <section className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-2">
            <div className="col-span-3">
              <h2 className="text-lg font-bold text-indigo-800 mb-3">Quick Links</h2>
              <QuickLinks />
            </div>
            <div className="col-span-2 hidden md:block relative">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="sticky top-24"
              >
                <AIChatBox open={false} onClose={() => {}} /> {/* Placeholder - opens from Navbar */}
                <div className="bg-gradient-to-br from-indigo-100 to-pink-100 rounded-2xl p-5 mt-6 shadow-md">
                  <div className="text-md font-semibold text-indigo-700 mb-2">Need help?</div>
                  <button
                    className="bg-indigo-600 hover:bg-pink-500 text-white font-bold px-6 py-2 rounded-full transition"
                    onClick={() => setAIOpen(true)}
                  >
                    Ask Dodo AI Assistant
                  </button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}