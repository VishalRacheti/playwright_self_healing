import express from "express";
import "dotenv/config";
import { JSDOM } from "jsdom";

const app = express();
app.use(express.json());

app.post("/tool/dom-analyze", async (req, res) => {
  const { failedSelector, dom } = req.body;

  const document = new JSDOM(dom).window.document;

  // collect possible interactive elements
  const elements = [...document.querySelectorAll("button, input, a")];

  const candidates = elements
    .map(el => {
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id,
        name: el.getAttribute("name"),
        type: el.getAttribute("type"),
        text: el.textContent?.trim(),
        selector: el.id
          ? `#${el.id}`
          : `${el.tagName.toLowerCase()}`
      };
    })
    .filter(c => c.selector);

  res.json({ candidates });
});

app.listen(3333, () => {
  console.log("✅ MCP Server (DOM aware) running on http://localhost:3333");
});
