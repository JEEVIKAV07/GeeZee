import express from "express";
import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT) || 3001;
const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");
const inquiryFile = path.join(here, "data", "contact-inquiries.jsonl");
const fields = ["name", "email", "service", "message"];
const maxLengths = { name: 120, email: 254, service: 120, message: 5000 };

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/contact", async (request, response, next) => {
  const inquiry = {};

  for (const field of fields) {
    const value = request.body?.[field];
    if (typeof value !== "string" || !value.trim() || value.trim().length > maxLengths[field]) {
      return response.status(400).json({
        error: `${field[0].toUpperCase()}${field.slice(1)} is required and must be no more than ${maxLengths[field]} characters.`
      });
    }
    inquiry[field] = value.trim();
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
    return response.status(400).json({ error: "Enter a valid email address." });
  }

  try {
    await mkdir(path.dirname(inquiryFile), { recursive: true });
    await appendFile(inquiryFile, `${JSON.stringify({ id: randomUUID(), receivedAt: new Date().toISOString(), ...inquiry })}\n`, {
      encoding: "utf8",
      flag: "a"
    });
    return response.status(201).json({ message: "Your inquiry was received. Our team will be in touch." });
  } catch (error) {
    return next(error);
  }
});

app.use("/api", (_request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});

if (process.env.NODE_ENV === "production") {
  const dist = path.join(projectRoot, "dist");
  app.use(express.static(dist));
  app.get(/.*/, (_request, response) => response.sendFile(path.join(dist, "index.html")));
}

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "Request body must be valid JSON." });
  }
  console.error("Request failed:", error);
  return response.status(500).json({ error: "The request could not be completed. Please try again later." });
});

app.listen(port, () => {
  console.log(`GEEZEE API listening on http://localhost:${port}`);
});
