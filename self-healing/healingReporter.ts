import fs from "fs";
import path from "path";
import { healingEvents, HealingEvent } from "./healingStore";

const resultsDir = path.join(process.cwd(), "test-results");
const reportPath = path.join(resultsDir, "healing-report.json");

export function logHealingEvent(event: HealingEvent) {
  healingEvents.push(event);

  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir);
  }

  fs.writeFileSync(reportPath, JSON.stringify(healingEvents, null, 2));
}
