import { expect, test } from "@playwright/test";
import { seed } from "@repo/db/seed";

test.describe("ADMIN BACKEND", () => {
  test.beforeAll(async () => {
    await seed();
  });

  test.afterAll(async () => {
    await seed();
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/store/login");
    await page.getByPlaceholder("admin@techstore.com").fill("admin@techstore.com");
    await page.getByPlaceholder("••••••••").fill("admin123");
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page).toHaveURL("/store", { timeout: 15000 });
  });

  test(
    "Admin dashboard shows real products from database @s2",
    async ({ page }) => {
      await expect(page.getByText("MacBook Pro Stand")).toBeVisible({ timeout: 15000 });
      await expect(page.getByText("Mechanical Keyboard", { exact: true }).first()).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Admin can add a product and it appears in the table @s2",
    async ({ page }) => {
      await page.getByRole("button", { name: "+ Add Product" }).click();
      await page.waitForSelector("text=Add New Product");
      await page.locator('input[aria-label="Product name"]').fill("Test Monitor");
      await page.locator('input[aria-label="Product category"]').fill("Monitors");
      await page.locator('input[aria-label="Product price"]').fill("299.99");
      await page.locator('input[aria-label="Product stock quantity"]').fill("10");
      await page.locator('input[aria-label="Product description"]').fill("A test monitor for testing");
      await page.getByRole("button", { name: "Add Product" }).click();
      await page.waitForTimeout(2000);
      await expect(page.getByText("Test Monitor", { exact: true }).first()).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Admin can delete a product @s2",
    async ({ page }) => {
      await expect(page.getByText("Cable Management Kit", { exact: true }).first()).toBeVisible({ timeout: 15000 });
      await page.getByRole("button", { name: "Delete Cable Management Kit" }).click();
      await expect(page.getByText("Cable Management Kit", { exact: true })).not.toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Admin can edit a product @s2",
    async ({ page }) => {
      await page.getByRole("button", { name: "Edit MacBook Pro Stand" }).click();
      await page.getByLabel("Product name").clear();
      await page.getByLabel("Product name").fill("MacBook Pro Stand V2");
      await page.getByRole("button", { name: "Save Changes" }).click();
      await expect(page.getByText("MacBook Pro Stand V2", { exact: true }).first()).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Admin orders tab shows real orders from database @s2",
    async ({ page }) => {
      await page.getByRole("button", { name: "Orders" }).click();
      await expect(page.getByText("ORD-001")).toBeVisible({ timeout: 15000 });
      await expect(page.getByText("Alex").first()).toBeVisible({ timeout: 15000 });
    },
  );
});