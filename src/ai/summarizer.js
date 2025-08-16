/**import OpenAI from "openai";
import { OPENAI_API_KEY } from "../config.js";

const client = OPENAI_API_KEY ? new OpenAI({ apiKey: OPENAI_API_KEY }) : null;

export async function summarizeOSINT(data) {
  if (!client) {
    return "DEV SUMMARY: Found " + JSON.stringify(data);
  }

  const prompt = `
You are an OSINT analyst. Summarize these findings into key points, risk level, and next steps:

${JSON.stringify(data)}
  `;

  const resp = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 400,
  });

  return resp.choices[0].message.content;
} **/
