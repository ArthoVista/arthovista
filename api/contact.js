// Vercel Serverless Function — api/contact.js
// Deploy on Vercel and set MONGODB_URI in your Vercel project environment variables.
// Each card/scheme/service stores submissions in its own MongoDB collection.

import { MongoClient } from "mongodb";
import security from "../server/config/security.js";
import twilioService from "../server/services/twilioService.js";

const { isOriginAllowed } = security;
const { verifyMobileReachability } = twilioService;

let cachedClient = null;

import dns from "dns";

try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch {}

async function getClient() {
  if (cachedClient) return cachedClient;
  const uri = process.env.LEADS_MONGODB_URI || process.env.MONGODB_URI;
  const client = new MongoClient(uri);
  await client.connect();
  cachedClient = client;
  return client;
}

export default async function handler(req, res) {
  // CORS headers aligned with allowlist (no wildcard + credentials combination)
  const origin = req.headers?.origin;
  if (origin) {
    if (!isOriginAllowed(origin)) {
      return res.status(403).json({ success: false, message: "Origin not allowed by CORS." });
    }
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({ status: "ok" });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed." });
  }

  const { name, phone, email, service, message, source } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({ success: false, message: "Name and phone are required." });
  }

  const mobileCheck = await verifyMobileReachability(phone);
  if (!mobileCheck.ok) {
    return res.status(mobileCheck.statusCode || 400).json({
      success: false,
      message: mobileCheck.message,
    });
  }

  try {
    const client = await getClient();
    const db = client.db();
    const collectionName = "Website_Leads";
    const collection = db.collection(collectionName);

    const doc = {
      name: name.trim(),
      phone: phone.trim(),
      email: (email || "").trim().toLowerCase(),
      service: service || "General Consultation",
      leadType: service || "General Consultation",
      message: message || "",
      source: source || "website",
      status: "new",
      ipAddress: req.headers["x-forwarded-for"] || "",
      createdAt: new Date(),
    };

    const result = await collection.insertOne(doc);

    // Automatically sync lead to Google Sheets (non-blocking)
    const sheetsWebhookUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();
    if (sheetsWebhookUrl) {
      fetch(sheetsWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: doc.name,
          phone: doc.phone,
          email: doc.email,
          service: doc.service,
          message: doc.message,
          source: doc.source,
          date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
        })
      }).catch(err => {
        console.warn('Google Sheets sync notice:', err.message);
      });
    }

    return res.status(201).json({
      success: true,
      message: "Thank you! Our expert will call you within 24 hours.",
      id: result.insertedId,
      collection: collectionName,
    });
  } catch (err) {
    console.error("API /contact error:", err.message);
    return res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
}
