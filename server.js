// server.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { nanoid } from "nanoid";
import fetch from "node-fetch";
import { RateLimiterMemory } from "rate-limiter-flexible";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Basic config
const PORT = process.env.PORT || 5000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) {
  console.warn("Warning: OPENAI_API_KEY not set. /api/chat will return error until you set it.");
}

// Lowdb setup (file-based JSON DB)
const file = path.join(__dirname, "db.json"); // db file
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function initDB() {
  await db.read();
  db.data = db.data || { employees: [], tools: [], suggestions: [] };
  await db.write();
}
initDB();

// Rate limiter (very simple)
const rateLimiter = new RateLimiterMemory({
  points: parseInt(process.env.RATE_LIMIT_POINTS || "60"), // number of requests
  duration: parseInt(process.env.RATE_LIMIT_DURATION || "60") // per seconds
});

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Simple rate-limiting middleware
app.use(async (req, res, next) => {
  try {
    await rateLimiter.consume(req.ip);
    next();
  } catch (rejRes) {
    res.status(429).json({ error: "Too many requests" });
  }
});

/**
 * Basic CRUD for Employees
 */
app.get("/api/employees", async (req, res) => {
  await db.read();
  res.json(db.data.employees || []);
});

app.get("/api/employees/:id", async (req, res) => {
  await db.read();
  const emp = (db.data.employees || []).find(e => e.id === req.params.id);
  if (!emp) return res.status(404).json({ error: "Not found" });
  res.json(emp);
});

app.post("/api/employees", async (req, res) => {
  const { name, role, email, status = "offline" } = req.body;
  if (!name || !email) return res.status(400).json({ error: "name and email required" });
  const newEmp = { id: nanoid(), name, role, email, status };
  await db.read();
  db.data.employees.push(newEmp);
  await db.write();
  res.status(201).json(newEmp);
});

app.put("/api/employees/:id", async (req, res) => {
  await db.read();
  const idx = (db.data.employees || []).findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  db.data.employees[idx] = { ...db.data.employees[idx], ...req.body };
  await db.write();
  res.json(db.data.employees[idx]);
});

app.delete("/api/employees/:id", async (req, res) => {
  await db.read();
  db.data.employees = (db.data.employees || []).filter(e => e.id !== req.params.id);
  await db.write();
  res.status(204).send();
});

/**
 * Tools endpoint
 */
app.get("/api/tools", async (req, res) => {
  await db.read();
  res.json(db.data.tools || []);
});

/**
 * Suggestions - (simple AI suggestions that can be seeded or generated)
 * We'll expose a lightweight endpoint that returns items from 'suggestions'
 * and also allows the client to ask the server to generate suggestions
 * (server will call OpenAI).
 */
app.get("/api/suggestions", async (req, res) => {
  await db.read();
  res.json(db.data.suggestions || []);
});

// Create suggestion entry (manual)
app.post("/api/suggestions", async (req, res) => {
  const { title, text, type = "generic" } = req.body;
  if (!title || !text) return res.status(400).json({ error: "title and text required" });
  const s = { id: nanoid(), title, text, type, createdAt: new Date().toISOString() };
  await db.read();
  db.data.suggestions.push(s);
  await db.write();
  res.status(201).json(s);
});

// Generate suggestions using OpenAI (proxy)
app.post("/api/generate-suggestion", async (req, res) => {
  if (!OPENAI_API_KEY) return res.status(500).json({ error: "OpenAI key not configured on server." });

  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "prompt required" });

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300
      })
    });

    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content ?? JSON.stringify(data);
    // Save to suggestions
    const suggestion = { id: nanoid(), title: "AI Suggestion", text, type: "ai", createdAt: new Date().toISOString() };
    await db.read();
    db.data.suggestions.push(suggestion);
    await db.write();

    res.json({ suggestion, raw: data });
  } catch (err) {
    console.error("generate-suggestion error:", err);
    res.status(500).json({ error: "Failed to generate suggestion" });
  }
});

/**
 * AI Chat proxy (used by frontend). Sends user's message to OpenAI and returns assistant reply.
 * IMPORTANT: This proxies the request from the front-end to OpenAI so the API key stays server-side.
 */
app.post("/api/chat", async (req, res) => {
  if (!OPENAI_API_KEY) return res.status(500).json({ error: "OpenAI key not configured on server." });
  const { message } = req.body;
  if (!message || typeof message !== "string") return res.status(400).json({ error: "message string required" });

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: message }],
        max_tokens: 800,
        temperature: 0.2
      })
    });

    const data = await r.json();
    // return the whole response along with convenience fields
    const assistant = data?.choices?.[0]?.message ?? null;
    res.json({ raw: data, assistant });
  } catch (err) {
    console.error("chat proxy error:", err);
    res.status(500).json({ error: "OpenAI request failed" });
  }
});

app.get("/", (_req, res) => {
  res.json({ status: "ok", version: "1.0.0", description: "DoDo Backend" });
});

// Generic error handler
app.use((err, _req, res, _next) => {
  console.error("Unhandled error", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`DoDo backend listening on http://localhost:${PORT}`);
});