import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: "N0ctane" },
  { path: "/about/", heading: "About me" },
  { path: "/projects/", heading: "Projects" },
  { path: "/projects/starlight-n0ct/", heading: "Starlight-N0ct" },
  { path: "/projects/n0metry/", heading: "N0metry" },
  { path: "/projects/memory-n0tes/", heading: "Memory-N0tes" },
  { path: "/projects/n0ctos/", heading: "N0ctOS" },
  { path: "/blog/", heading: "Blog" },
  { path: "/contact/", heading: "Get in touch" },
];

for (const route of routes) {
  test(`renders ${route.path}`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page.locator(".site-header")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("h1").first()).toContainText(route.heading);
    const hero = route.path === "/"
      ? page.locator(".home-hero .glitch-text")
      : page.locator(".page-hero .glitch-text");
    await expect(hero).toBeVisible();
  });
}

test("global navigation exposes the portfolio routes", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(navigation.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
  await expect(navigation.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about/");
  await expect(navigation.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects/");
  await expect(navigation.getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/blog/");
  await expect(navigation.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact/");
});

test("all palettes support independent light and dark appearances", async ({ page }) => {
  await page.goto("/");
  for (const palette of ["soft", "n0ctane", "overdrive"]) {
    await page.locator("[data-n0ct-theme-select]").selectOption(palette);
    await expect(page.locator("html")).toHaveAttribute("data-n0ct-theme", palette);
    await page.locator("[data-n0ct-mode-toggle]").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.locator("[data-n0ct-mode-toggle]").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  }
});

test("mobile navigation can be opened and closed", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Toggle navigation" });
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(navigation.getByRole("link", { name: "About" })).toBeVisible();
  await navigation.getByRole("link", { name: "About" }).click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/\/about\/$/);
});

test("reduced motion disables the animated glitch overlay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".home-hero .glitch-text")).toBeVisible();
  const animationName = await page.locator(".home-hero .glitch-text").evaluate((element) => {
    return getComputedStyle(element, "::before").animationName;
  });
  expect(animationName).toBe("none");
});
