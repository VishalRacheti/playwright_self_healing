import { test } from "@playwright/test";
import { Healer } from "../self-healing/healer";

test("SauceDemo login with self-healing", async ({ page }) => {
  const healer = new Healer(page, "SauceDemo login with self-healing");

  await page.goto("https://www.saucedemo.com");

  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");

  // intentionally broken selector
  await healer.click("#login-btn-broken");
});
