import { Page } from "@playwright/test";
import { findSimilarElements } from "./domSimilarity";
import { rankSelectorsHybrid } from "../llm/llmClient";
import { logHealingEvent } from "./healingReporter";

export class Healer {
  constructor(
    private page: Page,
    private testName?: string
  ) {}

  async click(selector: string) {
    try {
      await this.page.click(selector, { timeout: 2000 });
    } catch {
      console.log(`❌ Selector failed: ${selector}`);
      await this.healAndRetry("click", selector);
    }
  }

  private async healAndRetry(action: "click", failedSelector: string) {
    console.log("🔍 Finding similar DOM elements...");

    const candidates = await findSimilarElements(this.page, failedSelector);

    if (!candidates.length) {
      throw new Error("❌ No healing candidates found");
    }

    console.log("🧠 Ranking selectors...");
    const result = await rankSelectorsHybrid(failedSelector, candidates);

    console.log(`✅ Healed selector: ${result.selector}`);

    // 📊 LOG EVENT
    logHealingEvent({
      testName: this.testName,
      failedSelector,
      healedSelector: result.selector,
      strategy: result.strategy,
      timestamp: new Date().toISOString()
    });

    if (action === "click") {
      await this.page.click(result.selector, { timeout: 5000 });
    }
  }
}
