import nodemailer from "nodemailer";

export default async function contact(req, res) {
  const fail = (status, message) => res.status(status).json({ success: false, message });
  if (req.method !== "POST") return fail(405, "Use POST.");
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") {
    return fail(415, "Expected JSON.");
  }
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
}
