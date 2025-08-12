# DoDo Backend (Express + lowdb + OpenAI proxy)

## Setup

1. Copy `.env.example` -> `.env` and set `OPENAI_API_KEY`.
2. Install dependencies:
   npm install
3. Run in dev mode:
   npm run dev
4. Start production:
   npm start

Default server port: 5000

## Endpoints

- GET /api/employees
- GET /api/employees/:id
- POST /api/employees { name, role, email, status }
- PUT /api/employees/:id
- DELETE /api/employees/:id

- GET /api/tools

- GET /api/suggestions
- POST /api/suggestions { title, text, type }
- POST /api/generate-suggestion { prompt } -> generates suggestion via OpenAI and saves it

- POST /api/chat { message } -> proxies user message to OpenAI and returns assistant reply

## Example (frontend)

Fetch AI chat:
```js
const res = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: "What should I prepare for the 4pm meeting?" })
});
const data = await res.json();
console.log(data.assistant); // { role: 'assistant', content: '...' }
```

### Notes

This uses a file-based storage (db.json). For production migrate to a real DB (Postgres, Mongo).

Add authentication (JWT / session) before exposing write endpoints in production.

Limit OpenAI usage in production and enforce quotas and rate-limits.

---

## How the React front-end should call the backend

Use these example snippets:

- Chat (AI assistant):

```js
async function askAI(message) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });
  const data = await res.json();
  return data.assistant?.content ?? null;
}
```

- Get employees:

```js
const r = await fetch("/api/employees");
const employees = await r.json();
```

- Request AI-generated suggestion:

```js
const r = await fetch("/api/generate-suggestion", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt: "Give 5 quick action items for an employee with overdue timesheet." })
});
const result = await r.json();
console.log(result.suggestion);
```

### Security & Production Recommendations

Never put OPENAI_API_KEY in client-side code. Always proxy via server (what we implemented).

Add Authentication (e.g., JWT + refresh tokens) before allowing write or suggestion generation endpoints.

Move from lowdb to a managed DB for production (Postgres with Prisma or MongoDB).

Add logging & monitoring (e.g., Sentry), and better rate-limiting (Redis-based limiter) for scaled usage.

Optionally implement streaming responses to the frontend for a nicer chat UX.

Set up billing/quotas for OpenAI usage and consider restricting models or max tokens.

---

## 📂 Folder Structure

```
backend/
│── src/
│   ├── config/
│   │   ├── db.js
│   │   ├── passport.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   ├── services/
│   │   ├── userService.js
│   ├── app.js
│   └── server.js
│── .env
│── package.json
```

---

## 1️⃣ Install Dependencies

```bash
npm init -y
npm install express mongoose passport passport-google-oauth20 jsonwebtoken bcryptjs cookie-session cors dotenv
```

## 2️⃣ .env File

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
ADMIN_EMAIL=ojas@kuavadigital.com
```

## 3️⃣ src/config/db.js

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ DB Connection Error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
```

## 4️⃣ src/models/User.js

```javascript
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  googleId: { type: String, required: true },
  email: { type: String, required: true },
  name: String,
  avatar: String,
  role: { type: String, enum: ["admin", "user"], default: "user" },
  approved: { type: Boolean, default: false },
});

module.exports = mongoose.model("User", UserSchema);
```

## 5️⃣ src/config/passport.js

```javascript
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      const existingUser = await User.findOne({ googleId: profile.id });

      if (existingUser) return done(null, existingUser);

      const newUser = new User({
        googleId: profile.id,
        email: profile.emails[0].value,
        name: profile.displayName,
        avatar: profile.photos[0].value,
        role: profile.emails[0].value === process.env.ADMIN_EMAIL ? "admin" : "user",
        approved: profile.emails[0].value === process.env.ADMIN_EMAIL, // auto-approve admin
      });

      await newUser.save();
      return done(null, newUser);
    }
  )
);

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});
```

## 6️⃣ src/controllers/userController.js

```javascript
const User = require("../models/User");

exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.approveUser = async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { approved: true });
  res.json({ message: "✅ User approved" });
};

exports.rejectUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "❌ User rejected" });
};
```

## 7️⃣ src/routes/userRoutes.js

```javascript
const express = require("express");
const { getAllUsers, approveUser, rejectUser } = require("../controllers/userController");
const { isAdmin } = require("../middleware/roleMiddleware");
const router = express.Router();

router.get("/", isAdmin, getAllUsers);
router.put("/approve/:id", isAdmin, approveUser);
router.delete("/reject/:id", isAdmin, rejectUser);

module.exports = router;
```

## 8️⃣ src/middleware/roleMiddleware.js

```javascript
exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") return next();
  res.status(403).json({ message: "🚫 Not authorized" });
};
```

## 9️⃣ src/routes/authRoutes.js

```javascript
const express = require("express");
const passport = require("passport");
const router = express.Router();

router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/dashboard"); // after login
  }
);

router.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});

module.exports = router;
```

## 🔟 src/app.js

```javascript
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const cors = require("cors");
require("dotenv").config();
require("./config/passport");

const connectDB = require("./config/db");
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: process.env.JWT_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

module.exports = app;
```

## 1️⃣1️⃣ src/server.js

```javascript
const app = require("./app");

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
```