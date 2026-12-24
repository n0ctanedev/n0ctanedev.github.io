import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", title: "N0ctane", hero: ".portfolio-home__hero .glitch-wrapper" },
  { path: "/about/", title: "About me", hero: ".page-hero .glitch-wrapper" },
  { path: "/projects/", title: "Projects", hero: ".page-hero .glitch-wrapper" },
  { path: "/projects/starlight-n0ct/", title: "Starlight-N0ct", hero: ".page-hero .glitch-wrapper" },
  { path: "/projects/n0metry/", title: "N0metry", hero: ".page-hero .glitch-wrapper" },
  { path: "/projects/memory-n0tes/", title: "Memory-N0tes", hero: ".page-hero .glitch-wrapper" },
  { path: "/projects/n0ctos/", title: "N0ctOS", hero: ".page-hero .glitch-wrapper" },
  { path: "/blog/", title: "Blog", hero: ".page-hero .glitch-wrapper" },
  { path: "/contact/", title: "Get in touch", hero: ".page-hero .glitch-wrapper" },
];

for (const route of routes) {
  test(`renders ${route.path} with the shared hero treatment`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page.locator("header.header")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator(route.hero)).toBeVisible();
    await expect(page.locator(route.hero)).toContainText(route.title);
    const footer = await page.locator(".site-footer").boundingBox();
    const viewport = page.viewportSize();
    expect(footer).not.toBeNull();
    if (!footer) throw new Error("The footer has no layout box.");
    expect(footer.width).toBeGreaterThanOrEqual((viewport?.width ?? 0) - 1);
  });
}

test("the native Starlight-N0ct header exposes search and theme controls", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header.header");
  await expect(header.getByRole("button", { name: /search/i })).toBeVisible();
  await expect(header.locator("[data-n0ct-theme-select]")).toBeVisible();
  await expect(header.locator("[data-n0ct-mode-toggle]")).toBeVisible();
});

test("all palettes support independent light and dark appearances", async ({ page }) => {
  await page.goto("/");
  for (const palette of ["soft", "n0ctane", "overdrive"]) {
    const desktopTheme = page.locator("header.header [data-n0ct-theme-select]");
    const desktopMode = page.locator("header.header [data-n0ct-mode-toggle]");
    await desktopTheme.selectOption(palette);
    await expect(page.locator("html")).toHaveAttribute("data-n0ct-theme", palette);
    await desktopMode.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await desktopMode.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  }
});

test("the original hero canvas and CSS cursor pack are active", async ({ page }) => {
  await page.goto("/");
  const cursor = await page.locator("body").evaluate((element) => getComputedStyle(element).cursor);
  const aboutLink = page.getByRole("link", { name: /A little more about me/i });
  const linkCursor = await aboutLink.evaluate((element) => getComputedStyle(element).cursor);
  await expect(page.locator(".portfolio-home__hero canvas")).toBeVisible();
  expect(cursor).toContain("default-dark.svg");
  expect(linkCursor).toContain("hand-dark.svg");

  await page.locator("header.header [data-n0ct-mode-toggle]").click();
  const lightCursor = await page.locator("body").evaluate((element) => getComputedStyle(element).cursor);
  expect(lightCursor).toContain("default-light.svg");
});

test("native cursors are retained on touch input", async ({ page }) => {
  const browser = page.context().browser();
  expect(browser).not.toBeNull();
  if (!browser) throw new Error("The Playwright browser fixture is unavailable.");
  const touchContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const touchPage = await touchContext.newPage();
  await touchPage.goto("/");
  const cursor = await touchPage.locator("body").evaluate((element) => getComputedStyle(element).cursor);
  expect(cursor).toBe("auto");
  await touchContext.close();
});

test("reduced motion disables the original glitch animation without hiding text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".portfolio-home__hero .glitch-wrapper");
  await expect(hero).toBeVisible();
  const animationName = await hero.evaluate((element) => getComputedStyle(element, "::before").animationName);
  expect(animationName).toBe("none");
});

test("native mobile menu exposes the Starlight-N0ct theme controls", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("header.header")).toBeVisible();
  const menu = page.locator(".sl-menu-button");
  await expect(menu).toBeVisible();
  await menu.click();
  const mobileTheme = page.locator("#starlight__sidebar [data-n0ct-theme-control]");
  await expect(mobileTheme).toBeVisible();
  await mobileTheme.locator("[data-n0ct-theme-select]").selectOption("soft");
  await expect(page.locator("html")).toHaveAttribute("data-n0ct-theme", "soft");
  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(390);
});
