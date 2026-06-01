import { expect, test } from "@playwright/test";
import { seed } from "@repo/db/seed";

test.describe("STORE BACKEND - AUTH", () => {
  test.beforeAll(async () => {
    await seed();
  });

  test.afterAll(async () => {
    await seed();
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/store");
    await page.evaluate(() => localStorage.clear());
  });

  test(
    "Real login authenticates against database and shows user name @s2",
    async ({ page }) => {
      await page.goto("/store/login");
      await page.getByPlaceholder("user@techstore.com").fill("user@techstore.com");
      await page.getByPlaceholder("••••••••").fill("password123");
      await page.getByRole("button", { name: "Sign In" }).click();
      await expect(page).toHaveURL("/store", { timeout: 15000 });
      await expect(page.getByText("Hi, Alex")).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Wrong password shows error from real API @s2",
    async ({ page }) => {
      await page.goto("/store/login");
      await page.getByPlaceholder("user@techstore.com").fill("user@techstore.com");
      await page.getByPlaceholder("••••••••").fill("wrongpassword");
      await page.getByRole("button", { name: "Sign In" }).click();
      await expect(page.getByText("Invalid email or password.")).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Register creates real account and redirects to store @s2",
    async ({ page }) => {
      await page.goto("/store/register");
      await page.getByPlaceholder("Alex M").fill("Test User");
      await page.getByPlaceholder("you@example.com").fill(`test${Date.now()}@example.com`);
      await page.getByPlaceholder("••••••••").first().fill("Test123!");
      await page.getByPlaceholder("••••••••").last().fill("Test123!");
      await page.getByRole("button", { name: "Create Account" }).click();
      await expect(page).toHaveURL("/store", { timeout: 15000 });
      await expect(page.getByText("Hi, Test User")).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Password validation rejects weak passwords @s2",
    async ({ page }) => {
      await page.goto("/store/register");
      await page.getByPlaceholder("Alex M").fill("Test User");
      await page.getByPlaceholder("you@example.com").fill("test@example.com");
      await page.getByPlaceholder("••••••••").first().fill("password");
      await page.getByPlaceholder("••••••••").last().fill("password");
      await page.getByRole("button", { name: "Create Account" }).click();
      await expect(page.getByText("Password must contain at least one number.")).toBeVisible({ timeout: 15000 });
    },
  );
});

test.describe("STORE BACKEND - CHECKOUT & ORDERS", () => {
  test.beforeAll(async () => {
    await seed();
  });

  test.afterAll(async () => {
    await seed();
  });

  test(
    "Checkout shows account required message when not logged in @s2",
    async ({ page }) => {
      await page.goto("/store");
      await page.evaluate(() => localStorage.clear());
      await page.goto("/store/checkout");
      await expect(page.getByText("Account required to purchase")).toBeVisible({ timeout: 15000 });
      await expect(page.getByRole("link", { name: "Sign In" }).nth(1)).toBeVisible({ timeout: 15000 });
      await expect(page.getByRole("link", { name: "Create Account" })).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Logged in user sees checkout form @s2",
    async ({ page }) => {
      await page.goto("/store/login");
      await page.getByPlaceholder("user@techstore.com").fill("user@techstore.com");
      await page.getByPlaceholder("••••••••").fill("password123");
      await page.getByRole("button", { name: "Sign In" }).click();
      await expect(page).toHaveURL("/store", { timeout: 15000 });
      await page.getByText("+ Add to Cart").first().click();
      await page.goto("/store/checkout");
      await expect(page.getByText("Payment Details")).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Order history shows real orders from database @s2",
    async ({ page }) => {
      await page.goto("/store/login");
      await page.getByPlaceholder("user@techstore.com").fill("user@techstore.com");
      await page.getByPlaceholder("••••••••").fill("password123");
      await page.getByRole("button", { name: "Sign In" }).click();
      await expect(page).toHaveURL("/store", { timeout: 15000 });
      await page.goto("/store/history");
      await expect(page.getByText("ORD-001")).toBeVisible({ timeout: 15000 });
      await expect(page.getByText("ORD-004")).toBeVisible({ timeout: 15000 });
    },
  );

  test(
    "Order history shows lock when not logged in @s2",
    async ({ page }) => {
      await page.goto("/store");
      await page.evaluate(() => localStorage.clear());
      await page.goto("/store/history");
      await expect(page.getByText("Sign in to view your orders")).toBeVisible({ timeout: 15000 });
    },
  );
});