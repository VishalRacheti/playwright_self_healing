import { Page } from "@playwright/test";

export async function findSimilarElements(
  page: Page,
  failedSelector: string
) {
  await page.waitForLoadState("domcontentloaded");
  return await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll("button, input"));

    return elements.map(el => ({
      tag: el.tagName.toLowerCase(),
      id: el.id || undefined,
      name: el.getAttribute("name") || undefined,
      type: el.getAttribute("type") || undefined,
      text: el.textContent?.trim(),
      selector: el.id
        ? `#${el.id}`
        : el.getAttribute("name")
        ? `[name="${el.getAttribute("name")}"]`
        : el.tagName.toLowerCase()
    }));
  });
}
