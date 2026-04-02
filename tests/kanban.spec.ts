import { test, expect } from "@playwright/test";

test.describe("Kanban Board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Wait for board to render (StrictModeDroppable delays mount by 1 frame)
    await page.waitForSelector('[data-testid="board"]', { timeout: 10000 });
  });

  test("loads with 5 columns and dummy data", async ({ page }) => {
    const columns = page.locator('[data-testid="board-column"]');
    await expect(columns).toHaveCount(5);

    // Verify column names
    const titles = page.locator('[data-testid="column-title"]');
    await expect(titles.nth(0)).toHaveText("Backlog");
    await expect(titles.nth(1)).toHaveText("To Do");
    await expect(titles.nth(2)).toHaveText("In Progress");
    await expect(titles.nth(3)).toHaveText("Review");
    await expect(titles.nth(4)).toHaveText("Done");

    // At least one card visible
    const cards = page.locator('[data-testid="kanban-card"]');
    await expect(cards.count()).resolves.toBeGreaterThan(0);
  });

  test("adds a new card to a column", async ({ page }) => {
    const addBtn = page.locator('[data-testid="add-card-btn"]').first();
    await addBtn.click();

    // Modal opens
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();

    await page.fill("#card-title", "E2E Test Card");
    await page.fill("#card-details", "Created by Playwright");
    await page.click(".btn-submit");

    // Modal closes
    await expect(modal).not.toBeVisible();

    // Card appears in first column
    const firstColumnCards = page
      .locator('[data-testid="board-column"]')
      .first()
      .locator('[data-testid="kanban-card"]');
    const lastCard = firstColumnCards.last();
    await expect(lastCard).toContainText("E2E Test Card");
  });

  test("deletes a card", async ({ page }) => {
    const firstCol = page.locator('[data-testid="board-column"]').first();
    const cards = firstCol.locator('[data-testid="kanban-card"]');
    const initialCount = await cards.count();

    // Hover first card to reveal delete button
    const firstCard = cards.first();
    await firstCard.hover();
    await firstCard.locator('[data-testid="delete-card-btn"]').click();

    await expect(cards).toHaveCount(initialCount - 1);
  });

  test("renames a column", async ({ page }) => {
    const titleEl = page.locator('[data-testid="column-title"]').first();
    await titleEl.click();

    const input = page.locator('[data-testid="column-title-input"]').first();
    await expect(input).toBeVisible();
    await input.fill("My New Column");
    await input.press("Enter");

    await expect(page.locator('[data-testid="column-title"]').first()).toHaveText(
      "My New Column"
    );
  });

  test("drag and drop moves a card between columns", async ({ page }) => {
    const columns = page.locator('[data-testid="board-column"]');
    const srcCol = columns.nth(0); // Backlog
    const dstCol = columns.nth(1); // To Do

    const srcCards = srcCol.locator('[data-testid="kanban-card"]');
    const dstCards = dstCol.locator('[data-testid="kanban-card"]');

    const srcCountBefore = await srcCards.count();
    const dstCountBefore = await dstCards.count();

    // Get source card bounding box
    const srcCard = srcCards.first();
    const srcBox = await srcCard.boundingBox();
    const dstBox = await dstCol.locator('[data-testid="cards-list"]').boundingBox();

    if (!srcBox || !dstBox) throw new Error("Could not get bounding boxes");

    // Perform drag
    await page.mouse.move(srcBox.x + srcBox.width / 2, srcBox.y + srcBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(dstBox.x + dstBox.width / 2, dstBox.y + 40, { steps: 20 });
    await page.mouse.up();

    // Allow animation to settle
    await page.waitForTimeout(500);

    await expect(srcCards).toHaveCount(srcCountBefore - 1);
    await expect(dstCards).toHaveCount(dstCountBefore + 1);
  });
});
