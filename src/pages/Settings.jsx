import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AIChatBox from "../components/AIChatBox";
import NotificationsPanel from "../components/NotificationsPanel";
import { Sun, Moon, Monitor, Bot } from "lucide-react";
import { motion } from "framer-motion";

const themes = [
  { name: "Light", icon: Sun, value: "light" },
  { name: "Dark", icon: Moon, value: "dark" },
  { name: "macOS", icon: Monitor, value: "macos" },
];

export default function Settings() {
  const [theme, setTheme] = useState("light");
  const [aiOpen, setAIOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // For real app: persist theme in localStorage and update body class

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      <Sidebar />
      <div className="ml-[72px] md:ml-[240px] flex-1 flex flex-col min-h-screen">
        <Navbar onAIChatOpen={() => setAIOpen(true)} onNotificationsOpen={() => setNotifOpen(true)} />
        <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
        <AIChatBox open={aiOpen} onClose={() => setAIOpen(false)} />

        <main className="p-8">
          <div className="flex items-center gap-2 mb-4">
            <Monitor className="w-7 h-7 text-indigo-700" />
            <h1 className="text-2xl font-bold text-indigo-900">Settings</h1>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-md max-w-lg"
          >
            <h2 className="font-semibold text-lg text-indigo-800 mb-3">Theme Customization</h2>
            <div className="flex gap-8">
              {themes.map(t => (
                <button
                  key={t.value}
                  className={`flex flex-col items-center gap-2 rounded-xl p-4 border-2 transition ${
                    theme === t.value
                      ? "border-indigo-400 bg-indigo-50"
                      : "border-transparent hover:bg-indigo-50"
                  }`}
                  onClick={() => setTheme(t.value)}
                >
                  <t.icon className="w-8 h-8 text-indigo-700" />
                  <span className="font-medium">{t.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-8 bg-indigo-50 rounded-xl p-4 flex items-center gap-2">
              <Bot className="w-5 h-5 text-purple-600" />
              <span>Tip: You can ask DoDo AI to help you set your preferences!</span>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}