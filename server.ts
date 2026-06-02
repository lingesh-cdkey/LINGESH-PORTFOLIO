import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const CONTACT_EMAIL = "mvlingesh@gmail.com";

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 8080;

  app.use(express.json());

  // API Routes
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Please fill in all required fields." });
    }

    if (
      !process.env.EMAIL_USER ||
      !process.env.EMAIL_PASS ||
      process.env.EMAIL_PASS.includes("paste-your")
    ) {
      return res.status(500).json({
        error: "Email is not configured yet. Add EMAIL_USER and EMAIL_PASS in .env.local.",
      });
    }

    try {
      const transporter = nodemailer.createTransport({
        service: process.env.EMAIL_SERVICE || "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const safeName = escapeHtml(name.trim());
      const safeEmail = escapeHtml(email.trim());
      const safeSubject = escapeHtml((subject || `New portfolio message from ${name}`).trim());
      const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br>");

      const mailOptions = {
        from: `"Lingesh Portfolio" <${process.env.EMAIL_USER}>`,
        replyTo: email,
        to: process.env.EMAIL_TO || CONTACT_EMAIL,
        subject: subject || `New portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "No Subject"}\n\nMessage:\n${message}`,
        html: `
          <h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        `,
      };

      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: "Email sent successfully!" });
    } catch (error: any) {
      console.error("Error sending email:", error?.code || error?.message || error);
      const authFailed = error?.code === "EAUTH" || error?.responseCode === 535;
      res.status(500).json({
        error: authFailed
          ? "Gmail rejected the email login. Check EMAIL_USER and your Gmail App Password in .env.local."
          : "Failed to send email. Please try again later.",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
