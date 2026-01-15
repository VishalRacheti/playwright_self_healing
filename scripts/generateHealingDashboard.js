import fs from "fs";
import path from "path";

const resultsDir = path.join(process.cwd(), "test-results");
const reportPath = path.join(resultsDir, "healing-report.json");
const dashboardPath = path.join(resultsDir, "healing-dashboard.html");

if (!fs.existsSync(reportPath)) {
  console.error("❌ healing-report.json not found");
  process.exit(1);
}

const healingData = JSON.parse(fs.readFileSync(reportPath, "utf-8"));

const total = healingData.length;
const openAI = healingData.filter(e => e.strategy === "OPENAI").length;
const local = healingData.filter(e => e.strategy === "LOCAL").length;

const rows = healingData.map(e => `
<tr>
  <td>${e.testName || "-"}</td>
  <td>${e.failedSelector}</td>
  <td>${e.healedSelector}</td>
  <td>${e.strategy}</td>
  <td>${new Date(e.timestamp).toLocaleString()}</td>
</tr>
`).join("");

const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Playwright Self-Healing Dashboard</title>
  <style>
    body { font-family: Arial; padding: 20px; background: #f4f6f8; }
    h1 { color: #333; }
    .stats { display: flex; gap: 20px; margin-bottom: 20px; }
    .card {
      background: white;
      padding: 15px;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0,0,0,.1);
      min-width: 180px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background: white;
    }
    th, td {
      padding: 10px;
      border-bottom: 1px solid #ddd;
      text-align: left;
    }
    th { background: #222; color: white; }
    tr:hover { background: #f1f1f1; }
  </style>
</head>
<body>

<h1>🧠 Playwright Self-Healing Dashboard</h1>

<div class="stats">
  <div class="card"><b>Total Healings</b><br>${total}</div>
  <div class="card"><b>OpenAI Healings</b><br>${openAI}</div>
  <div class="card"><b>Local Healings</b><br>${local}</div>
</div>

<table>
  <thead>
    <tr>
      <th>Test Name</th>
      <th>Failed Selector</th>
      <th>Healed Selector</th>
      <th>Strategy</th>
      <th>Timestamp</th>
    </tr>
  </thead>
  <tbody>
    ${rows}
  </tbody>
</table>

</body>
</html>
`;

fs.writeFileSync(dashboardPath, html);
console.log("✅ Healing dashboard generated:", dashboardPath);
