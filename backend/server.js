const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5001;

/* Error Handling */

process.on("uncaughtException", (err) => {
    console.error("UNCAUGHT EXCEPTION:");
    console.error(err);
});

process.on("unhandledRejection", (err) => {
    console.error("UNHANDLED REJECTION:");
    console.error(err);
});

/* Middleware */

const allowedOrigin = process.env.FRONTEND_URL;

app.use(cors({
  origin: allowedOrigin || true,
  credentials: true
}));
app.use(express.json({ limit: "32kb" }));

/* Home Route */

app.get("/", (req, res) => {
    res.send("Backend is running");
});

/* Contact Route */


// Bounded, in-memory limiter per running instance.
const attempts = new Map();
function allowed(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.until > now) return ++entry.count <= 3;
  if (attempts.size >= 5000) {
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
    if (attempts.size >= 5000) return false;
  }
  attempts.set(ip, { count: 1, until: now + 600000 });
  return true;
}

app.post("/contact", async (req, res) => {
  const fail = (status, message) => res.status(status).json({ success: false, message });
  if (req.method !== "POST") return fail(405, "Use POST.");
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") {
    return fail(415, "Expected JSON.");
  }
  const ip = req.ip;
  if (!allowed(ip)) return fail(429, "Too many attempts. Please wait ten minutes.");
  if (req.body?.website) return fail(400, "Unable to accept this submission.");
  const { name, email, subject, message } = req.body ?? {};
  if ([name, email, subject, message].some(v => typeof v !== "string" || !v.trim()) ||
      name.length > 120 || subject.length > 200 || message.length > 5000 ||
      email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
      /[\r\n]/.test(subject)) {
    return fail(400, "Check your details and keep your message under 5,000 characters.");
  }
  const { EMAIL_USER: user, EMAIL_PASS: pass } = process.env;
  if (!user || !pass) return fail(503, "Email delivery is unavailable.");
  const mailer = nodemailer.createTransport({
    host: "smtp.gmail.com", port: 587, secure: false, requireTLS: true,
    auth: { user, pass }, connectionTimeout: 7000, greetingTimeout: 5000, socketTimeout: 10000
  });
  try {
    await mailer.sendMail({
      from: user, to: user, replyTo: email,
      subject: "Portfolio Contact: " + subject,
      text: name + " <" + email + ">\n\n" + message
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Contact delivery failed", err.code, err.responseCode);
    return fail(502, "Could not confirm email delivery.");
  }
});

/* Start Server */

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

server.on("error", (err) => {
    console.error("SERVER ERROR:");
    console.error(err);
});

