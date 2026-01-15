import OpenAI from "openai";
import "dotenv/config";

type Candidate = {
  tag: string;
  id?: string;
  name?: string;
  type?: string;
  text?: string;
  selector: string;
};

export type HealingResult = {
  selector: string;
  strategy: "OPENAI" | "LOCAL";
};

export async function rankSelectorsHybrid(
  failedSelector: string,
  candidates: Candidate[]
): Promise<HealingResult> {

  if (candidates.length === 0) {
    throw new Error("No candidate elements found for healing");
  }

  // 🆓 LOCAL MODE
  if (!process.env.OPENAI_API_KEY) {
    console.log("🧠 Using Local Heuristic Ranking");

    const best = candidates.sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;

      if (a.id && failedSelector.includes(a.id)) scoreA += 3;
      if (a.text && failedSelector.includes(a.text)) scoreA += 2;

      if (b.id && failedSelector.includes(b.id)) scoreB += 3;
      if (b.text && failedSelector.includes(b.text)) scoreB += 2;

      return scoreB - scoreA;
    })[0];

    return {
      selector: best.selector,
      strategy: "LOCAL"
    };
  }

  // 🤖 OPENAI MODE
  console.log("🤖 Using OpenAI LLM for selector ranking");

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const prompt = `
You are an expert Playwright automation engineer.

A selector has failed:
${failedSelector}

Candidate DOM elements:
${JSON.stringify(candidates, null, 2)}

Return ONLY the best selector string.
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0
  });

  const selector =
    response.choices[0]?.message?.content
      ?.trim()
      ?.split("\n")[0]
      ?.replace(/["'`]/g, "");

  if (!selector) {
    throw new Error("LLM did not return a valid selector");
  }

  return {
    selector,
    strategy: "OPENAI"
  };
}
