import express from "express";
import { checkEmail } from "../services/hibp.js";
import { lookupDomain } from "../services/whois.js";
import { combineResults } from "../services/mergeResults.js";
// AI temporarily removed
import { saveScan } from "../services/scanServices.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).json({ error: "Missing query parameter 'q'" });

  try {
    const hibpData = await checkEmail(q);
    const whoisData = await lookupDomain(q);
    const merged = combineResults(hibpData, whoisData);

    // Save scan to database
    const savedScan = await saveScan({
      userId: req.user?.id || null, // null if guest
      targetType: hibpData?.email ? "email" : "domain",
      targetValue: q
    });

    res.json({
      scan_id: savedScan.id,
      input: q,
      raw_data: merged
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }  
});

export default router;
