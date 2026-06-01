import { expect, test } from "@playwright/test";
import { seed } from "@repo/db/seed";

test.describe("ADMIN BACKEND", () => {
  test.beforeAll(async () => {
    await seed();
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/store/login");
    await page.getByPlaceholder("admin@techstore.com").fill("admin@techstore.com");
    await page.getByPlaceholder("••••••••").fill("admin123");
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page).toHaveURL("/store");
  });

  test(
    "Admin dashboard shows real products from database @s2",
    async ({ page }) => {
      await expect(page.getByText("MacBook Pro Stand")).toBeVisible();
      await expect(page.getByText("Mechanical Keyboard", { exact: true }).first()).toBeVisible();
    },
  );

  test(
    "Admin can add a product and it appears in the table @s2",
    async ({ page }) => {
        await page.getByRole("button", { name: "+ Add Product" }).click();
        await page.getByLabel("Product name").fill("Test Monitor");
        await page.getByLabel("Product category").fill("Monitors");
        await page.getByLabel("Product price").fill("299.99");
        await page.getByLabel("Product stock quantity").fill("10");
        await page.getByLabel("Product description").fill("A test monitor for testing");
        await page.getByRole("button", { name: "Add Product" }).click();
        await expect(page.getByText("Test Monitor", { exact: true }).first()).toBeVisible({ timeout: 15000 });
    },
 );

  test(
    "Admin can delete a product @s2",
    async ({ page }) => {
      await expect(page.getByText("Cable Management Kit", { exact: true }).first()).toBeVisible();
      await page.getByRole("button", { name: "Delete Cable Management Kit" }).click();
      await expect(page.getByText("Cable Management Kit", { exact: true })).not.toBeVisible();
    },
  );

  test(
    "Admin can edit a product @s2",
    async ({ page }) => {
      await page.getByRole("button", { name: "Edit MacBook Pro Stand" }).click();
      await page.getByLabel("Product name").clear();
      await page.getByLabel("Product name").fill("MacBook Pro Stand V2");
      await page.getByRole("button", { name: "Save Changes" }).click();
      await expect(page.getByText("MacBook Pro Stand V2", { exact: true }).first()).toBeVisible();
    },
  );

  test(
    "Admin orders tab shows real orders from database @s2",
    async ({ page }) => {
      await page.getByRole("button", { name: "Orders" }).click();
      await expect(page.getByText("ORD-001")).toBeVisible();
      await expect(page.getByText("Alex").first()).toBeVisible();
    },
  );
});