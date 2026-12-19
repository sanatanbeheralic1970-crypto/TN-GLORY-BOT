const express = require("express");
const crypto = require("crypto");
const app = express();
app.use(express.json());

/*
  Demo production pattern:
  - Set LICENSE_KEYS on the server, never inside the Android app.
  - Use HTTPS.
  - Replace this in-memory store with a database before public deployment.
  - For each key, bind the first successful activation to one installation ID.
*/
const keys = new Set((process.env.LICENSE_KEYS || "").split(",").map(x => x.trim()).filter(Boolean));
const activations = new Map();

app.post("/api/license/verify", (req, res) => {
  const { key, deviceId } = req.body || {};
  if (typeof key !== "string" || typeof deviceId !== "string" || !key || !deviceId) {
    return res.status(400).json({ valid: false, message: "Missing key or device ID." });
  }
  if (!keys.has(key)) return res.status(403).json({ valid: false, message: "Invalid license key." });

  const existingDevice = activations.get(key);
  if (existingDevice && existingDevice !== deviceId) {
    return res.status(403).json({ valid: false, message: "This key is already activated on another device." });
  }
  activations.set(key, deviceId);
  return res.json({ valid: true, message: "License authorized." });
});

app.get("/health", (_req, res) => res.json({ ok: true, service: "TN GLORY BOT license server" }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`TN GLORY BOT license server listening on ${port}`));
