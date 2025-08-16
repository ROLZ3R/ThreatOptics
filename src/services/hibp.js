import axios from "axios";
import { HIBP_API_KEY } from "../config.js";

export async function checkEmail(email) {
  if (!HIBP_API_KEY) {
    return [{ Title: "DEV SAMPLE breach", Name: "dev-breach", Date: "2025-01-01" }];
  }

  try {
    const url = `https://haveibeenpwned.com/api/v3/breachedaccount/${email}`;
    const res = await axios.get(url, {
      headers: {
        "hibp-api-key": HIBP_API_KEY,
        "User-Agent": "ThreatOptics",
      },
    });
    return res.data;
  } catch {
    return [];
  }
}
