import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, X } from "lucide-react";

const AI_API_URL = process.env.REACT_APP_AI_API_URL || "https://api.openai.com/v1/chat/completions";
const AI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY || "sk-xxx"; // Use an .env

export default function AIChatBox({ open, onClose }) {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi! 👋 How can I help you today at DoDo Dashboard?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    if (open && chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage() {
    if (!input) return;
    setMessages(msgs => [...msgs, { sender: "user", text: input }]);
    setLoading(true);
    setInput("");
    try {
      // Replace with your AI call
      const res = await fetch(AI_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: "You are a friendly employee assistant for the DoDo Dashboard." },
            ...messages.filter(m => m.sender === "user").map(m => ({ role: "user", content: m.text })),
            { role: "user", content: input },
          ],
          max_tokens: 80,
        }),
      });
      const data = await res.json();
      const aiMsg =
        data?.choices?.[0]?.message?.content ||
        "Sorry, I'm having trouble thinking right now! Try again later.";
      setMessages(msgs => [...msgs, { sender: "ai", text: aiMsg }]);
    } catch {
      setMessages(msgs => [
        ...msgs,
        { sender: "ai", text: "Sorry, something went wrong with the AI service." },
      ]);
    }
    setLoading(false);
  }

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 120 }}
        transition={{ duration: 0.25 }}
        className="fixed bottom-4 right-4 z-50 w-[370px] max-w-[94vw] bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden"
        style={{ minHeight: 420 }}
      >
        <div className="flex items-center bg-indigo-100 px-4 py-3">
          <Bot className="w-6 h-6 text-purple-600 mr-2" />
          <span className="font-semibold text-indigo-800">Dodo AI Assistant</span>
          <button className="ml-auto rounded-full hover:bg-pink-100 p-1 transition" onClick={onClose}>
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div
          ref={chatRef}
          className="flex-1 overflow-y-auto px-4 py-3 bg-gradient-to-br from-indigo-50 to-pink-50"
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={`mb-3 flex ${
                m.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] px-4 py-2 rounded-xl text-sm shadow ${
                  m.sender === "user"
                    ? "bg-indigo-200 text-indigo-900"
                    : "bg-pink-100 text-purple-900"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="mb-3 flex items-center">
              <div className="bg-pink-100 text-purple-900 px-4 py-2 rounded-xl text-sm shadow animate-pulse">
                Thinking...
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 px-3 pb-3 pt-2 border-t">
          <input
            className="flex-1 rounded-full px-4 py-2 bg-indigo-50 focus:bg-white focus:outline-none transition"
            type="text"
            value={input}
            placeholder="Ask anything..."
            disabled={loading}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !loading && sendMessage()}
          />
          <button
            className="rounded-full p-2 bg-indigo-200 hover:bg-indigo-300 transition"
            onClick={sendMessage}
            disabled={loading || !input}
          >
            <Send className="w-5 h-5 text-indigo-800" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}