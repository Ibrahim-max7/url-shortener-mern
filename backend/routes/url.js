import express from "express";
import Url from "../models/Url.js";
import { nanoid } from "nanoid";

const router = express.Router();

router.post("/shorten", async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) {
      return res.status(400).json({ error: "Original URL is required" });
    }
    try {
      new URL(originalUrl);
    } catch (_) {
      return res.status(400).json({ error: "Invalid URL format" });
    }

    let shortId;
    let exists = true;

    // Fix the infinite loop - was checking 'while (exists)' which is always true
    while (exists) {
      shortId = nanoid(7);
      exists = await Url.findOne({ shortId }); // Changed shortID to shortId
    }

    const url = await Url.create({ originalUrl, shortId }); // Changed shortID to shortId
    res.json({ shortUrl: `${process.env.BASE_URL}/${url.shortId}` }); // Changed shortID to shortId
  } catch (error) {
    console.error("Error shortening URL:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:shortId", async (req, res) => {
  // Changed shortID to shortId
  try {
    const { shortId } = req.params; // Changed shortID to shortId
    const url = await Url.findOne({ shortId }); // Changed shortID to shortId
    if (!url) {
      return res.status(404).json({ error: "URL not found" });
    }
    url.clicks += 1;
    await url.save();
    return res.redirect(url.originalUrl);
  } catch (error) {
    console.error("Error redirecting to original URL:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
