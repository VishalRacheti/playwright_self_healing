# Playwright Self-Healing Automation

This project demonstrates **Self-Healing automation with Playwright**, which helps maintain test stability by automatically detecting broken selectors and finding alternative elements. It reduces test failures caused by UI changes.

---

## 🔹 Features

- Automatic **selector healing** for failed locators.
- Uses **AI/heuristic-based ranking** to find alternative elements.
- Works with **Playwright test runner**.
- Logs and reports all selector changes for debugging.
- Easy integration with existing Playwright frameworks.

---

## 🛠️ Prerequisites

- Node.js >= 18
- npm or yarn
- Playwright >= 1.40

Optional (if using AI-based healing):

- OpenAI API key (for ML-based element suggestion)

---

## ⚡ Installation

1. Clone this repository:

```bash
git clone <your-repo-url>
cd playwright-self-healing
