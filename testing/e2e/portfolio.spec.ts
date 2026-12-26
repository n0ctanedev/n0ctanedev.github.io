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

test("Overdrive is the default and all palettes support independent light/dark appearances", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-n0ct-theme", "overdrive");
  await expect(page.locator("header.header [data-n0ct-theme-select]")).toHaveValue("overdrive");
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

test("reduced motion disables glitch animation and pointer parallax", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".portfolio-home__hero .glitch-wrapper");
  await expect(hero).toBeVisible();
  const animationName = await hero.evaluate((element) => getComputedStyle(element, "::before").animationName);
  expect(animationName).toBe("none");

  const background = page.locator(".portfolio-home__hero img").first();
  const before = await background.evaluate((element) => getComputedStyle(element).transform);
  await page.mouse.move(0, 0);
  await page.waitForTimeout(100);
  const after = await background.evaluate((element) => getComputedStyle(element).transform);
  expect(after).toBe(before);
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


test("the measured hero waits for the custom font and character artwork", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => {
    await document.fonts.load('100px "Circuit Forem"');
    await document.fonts.ready;
  });

  const metrics = await page.evaluate(() => {
    const box = document.querySelector(".portfolio-home__hero [data-hero-line='top']")?.parentElement;
    const top = document.querySelector<HTMLElement>("[data-hero-line='top']");
    const bottom = document.querySelector<HTMLElement>("[data-hero-line='bottom']");
    const image = document.querySelector<HTMLImageElement>(
      "[data-hero-measurement='top'] img",
    );

    return {
      fontLoaded: document.fonts.check('100px "Circuit Forem"'),
      imageLoaded: Boolean(image?.complete && image.naturalWidth > 0),
      boxWidth: box?.getBoundingClientRect().width ?? 0,
      topWidth: top?.scrollWidth ?? Number.POSITIVE_INFINITY,
      topClientWidth: top?.clientWidth ?? 0,
      bottomWidth: bottom?.scrollWidth ?? Number.POSITIVE_INFINITY,
      bottomClientWidth: bottom?.clientWidth ?? 0,
      topFontSize: Number.parseFloat(top ? getComputedStyle(top).fontSize : "0"),
      bottomFontSize: Number.parseFloat(
        bottom ? getComputedStyle(bottom).fontSize : "0",
      ),
    };
  });

  expect(metrics.fontLoaded).toBe(true);
  expect(metrics.imageLoaded).toBe(true);
  expect(metrics.boxWidth).toBeGreaterThan(0);
  expect(metrics.topFontSize).toBeGreaterThan(0);
  expect(metrics.bottomFontSize).toBeGreaterThan(0);
  expect(metrics.topWidth).toBeLessThanOrEqual(metrics.topClientWidth + 1);
  expect(metrics.bottomWidth).toBeLessThanOrEqual(metrics.bottomClientWidth + 4);
});

test("the static hero hex grid does not change without interaction", async ({ page }) => {
  await page.goto("/");
  const canvas = page.locator(".portfolio-home__hero canvas");
  await expect(canvas).toBeVisible();
  const firstFrame = await canvas.evaluate((element) => (element as HTMLCanvasElement).toDataURL());
  await page.waitForTimeout(500);
  const secondFrame = await canvas.evaluate((element) => (element as HTMLCanvasElement).toDataURL());
  expect(secondFrame).toBe(firstFrame);
});

test("all portfolio routes stay inside the viewport at critical responsive widths", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const widths = [320, 360, 390, 430, 680, 681, 768, 860, 861, 1024, 1440, 1920];

  for (const width of widths) {
    await page.setViewportSize({
      width,
      height: width < 700 ? 844 : 960,
    });

    for (const route of routes) {
      await page.goto(route.path);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      const metrics = await page.evaluate(() => {
        const width = window.innerWidth;
        const header = document.querySelector("header.header")?.getBoundingClientRect();
        const footer = document.querySelector(".site-footer")?.getBoundingClientRect();
        const title = document.querySelector(".page-hero__title")?.getBoundingClientRect();
        const overflowingHeadings = Array.from(
          document.querySelectorAll<HTMLElement>(".page-hero__title"),
        ).filter((element) => {
          const content = element.querySelector<HTMLElement>(".glitch-wrapper");
          const rect = (content ?? element).getBoundingClientRect();
          return (
            rect.left < -1 ||
            rect.right > width + 1 ||
            element.scrollWidth > element.clientWidth + 4
          );
        }).length;
        const overflowingHeroLines = Array.from(
          document.querySelectorAll<HTMLElement>("[data-hero-line]"),
        ).filter((element) => element.scrollWidth > element.clientWidth + 4).length;

        return {
          viewportWidth: width,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          headerLeft: header?.left ?? Number.NEGATIVE_INFINITY,
          headerRight: header?.right ?? Number.POSITIVE_INFINITY,
          footerLeft: footer?.left ?? Number.NEGATIVE_INFINITY,
          footerRight: footer?.right ?? Number.POSITIVE_INFINITY,
          footerWidth: footer?.width ?? 0,
          titleLeft: title?.left ?? 0,
          titleRight: title?.right ?? width,
          overflowingHeadings,
          overflowingHeroLines,
        };
      });

      expect(
        metrics.documentWidth,
        `${route.path} at ${width}px has document overflow`,
      ).toBeLessThanOrEqual(metrics.viewportWidth + 1);
      expect(
        metrics.bodyWidth,
        `${route.path} at ${width}px has body overflow`,
      ).toBeLessThanOrEqual(metrics.viewportWidth + 1);
      expect(metrics.headerLeft, `${route.path} header starts outside the viewport`).toBeGreaterThanOrEqual(-1);
      expect(metrics.headerRight, `${route.path} header ends outside the viewport`).toBeLessThanOrEqual(metrics.viewportWidth + 1);
      expect(metrics.footerLeft, `${route.path} footer does not reach the left viewport edge`).toBeGreaterThanOrEqual(-1);
      expect(metrics.footerRight, `${route.path} footer does not reach the right viewport edge`).toBeLessThanOrEqual(metrics.viewportWidth + 1);
      expect(metrics.footerWidth, `${route.path} footer is not full width`).toBeGreaterThanOrEqual(metrics.viewportWidth - 1);
      expect(metrics.titleLeft, `${route.path} title starts outside the viewport`).toBeGreaterThanOrEqual(-1);
      expect(metrics.titleRight, `${route.path} title ends outside the viewport`).toBeLessThanOrEqual(metrics.viewportWidth + 1);
      expect(
        metrics.overflowingHeadings,
        `${route.path} at ${width}px has a clipped page title: ${JSON.stringify(metrics)}`,
      ).toBe(0);
      expect(
        metrics.overflowingHeroLines,
        `${route.path} at ${width}px has a clipped home hero line: ${JSON.stringify(metrics)}`,
      ).toBe(0);
    }
  }
});


test("the homepage uses one hero and switches between the paired city backgrounds", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".page-hero")).toHaveCount(0);
  await expect(page.locator(".portfolio-home__hero .glitch-wrapper")).toContainText("N0ctane");

  const dark = page.locator('[data-hero-background="dark"]');
  const light = page.locator('[data-hero-background="light"]');
  await expect(dark).toHaveCSS("visibility", "visible");
  await expect(light).toHaveCSS("visibility", "hidden");

  const assetReady = await dark.evaluate((element) => {
    const image = element as HTMLImageElement;
    return image.complete && image.naturalWidth > 0;
  });
  expect(assetReady).toBe(true);

  await page.locator("header.header [data-n0ct-mode-toggle]").click();
  await expect(light).toHaveCSS("visibility", "visible");
  await expect(dark).toHaveCSS("visibility", "hidden");
  const lightAssetReady = await light.evaluate((element) => {
    const image = element as HTMLImageElement;
    return image.complete && image.naturalWidth > 0;
  });
  expect(lightAssetReady).toBe(true);

  const optionBackground = await page.locator("header.header [data-n0ct-theme-select] option").first()
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  const rgbValues = optionBackground.match(/rgba?\(([^)]+)\)/)?.[1];
  const channels = rgbValues?.match(/\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const oklchLightness = optionBackground.match(/oklch\(\s*([\d.]+)/)?.[1];
  const isLightSurface =
    oklchLightness !== undefined
      ? Number(oklchLightness) > 0.9
      : channels.length >= 3 && channels.slice(0, 3).every((channel) => channel > 200);
  expect(isLightSurface, `Light-mode dropdown should be white: ${optionBackground}`).toBe(true);
});

test("the loading screen dismisses and scroll reveals activate", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const loader = page.locator("[data-site-loader]");
  await expect(loader).toBeVisible();
  await expect(loader).toHaveClass(/is-dismissed/, { timeout: 6000 });

  const revealSection = page.locator(".home-activity");
  await expect(revealSection).toHaveAttribute("data-reveal");
  await revealSection.scrollIntoViewIfNeeded();
  await expect(revealSection).toHaveClass(/is-visible/, { timeout: 3000 });
});

test("project and feature card groups use equal-width tracks", async ({ page }) => {
  await page.goto("/");
  const carouselCards = await page.locator(".project-carousel__card:not([aria-hidden='true'])").evaluateAll((items) =>
    items.map((item) => item.getBoundingClientRect().width),
  );
  expect(carouselCards).toHaveLength(4);
  expect(Math.max(...carouselCards) - Math.min(...carouselCards)).toBeLessThanOrEqual(1);

  await page.goto("/projects/");
  const projectCards = await page.locator(".project-card").evaluateAll((items) =>
    items.map((item) => {
      const rect = item.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    }),
  );
  expect(projectCards).toHaveLength(4);
  expect(Math.max(...projectCards.map((item) => item.width)) -
    Math.min(...projectCards.map((item) => item.width))).toBeLessThanOrEqual(1);
  expect(projectCards[0].height).toBe(projectCards[1].height);
  expect(projectCards[2].height).toBe(projectCards[3].height);
});

test("interior pages keep the footer close to the final content block", async ({ page }) => {
  await page.goto("/about/");
  const gap = await page.evaluate(() => {
    const content = document.querySelector(".content-page");
    const footer = document.querySelector(".site-footer");
    if (!content || !footer) return Number.POSITIVE_INFINITY;
    return footer.getBoundingClientRect().top - content.getBoundingClientRect().bottom;
  });
  expect(gap).toBeLessThanOrEqual(48);
});


test("the loader locks scrolling, starts at the top, and waits for hero WebP assets", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const state = await page.evaluate(() => ({
    loading: document.documentElement.classList.contains("site-loading"),
    overflow: getComputedStyle(document.documentElement).overflow,
    scrollY: window.scrollY,
  }));
  expect(state.loading).toBe(true);
  expect(state.overflow).toBe("hidden");
  expect(state.scrollY).toBe(0);

  await page.evaluate(() => window.scrollTo(0, 700));
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator("[data-site-loader]")).toHaveClass(/is-dismissed/, { timeout: 10000 });
  await expect(page.locator("html")).not.toHaveClass(/site-loading/);

  const images = await page.locator(".portfolio-home__hero img").evaluateAll((items) =>
    items.map((item) => {
      const image = item as HTMLImageElement;
      return { src: image.currentSrc, loaded: image.complete && image.naturalWidth > 0 };
    }),
  );
  expect(images.length).toBeGreaterThanOrEqual(4);
  expect(images.every((image) => image.src.endsWith(".webp") && image.loaded)).toBe(true);
  expect((await page.request.get("/backgrounds/hero-dark.webp")).status()).toBe(200);
  expect((await page.request.get("/backgrounds/hero-dark.png")).status()).toBe(404);
  expect((await page.request.get("/images/N0ctane-sitting.png")).status()).toBe(404);
});

test("homepage project rail has working arrows and automatic looping movement", async ({ page }) => {
  await page.goto("/");
  const viewport = page.locator("[data-project-viewport]");
  await expect(page.locator(".project-carousel__card")).toHaveCount(8);
  await page.mouse.move(8, 8);
  await page.waitForTimeout(900);
  const autoScrollPosition = await viewport.evaluate((element) => element.scrollLeft);
  expect(autoScrollPosition).toBeGreaterThan(0);
  await page.locator("[data-project-next]").click();
  await expect.poll(() => viewport.evaluate((element) => element.scrollLeft), { timeout: 2500 }).toBeGreaterThan(autoScrollPosition + 100);
  await page.locator("[data-project-prev]").click();
});

test("homepage has full-height slanted sections, activity preview, and GitHub stats", async ({ page }) => {
  await page.goto("/");
  for (const selector of [".home-intro", ".home-focus", ".home-activity", ".home-contact"]) {
    const height = await page.locator(selector).evaluate((element) => element.getBoundingClientRect().height);
    expect(height).toBeGreaterThanOrEqual((page.viewportSize()?.height ?? 0) * 0.88);
  }
  await expect(page.getByRole("heading", { name: /Notes from the process/i })).toBeVisible();
  await expect(page.locator(".github-stats img")).toHaveAttribute("src", /github-readme-stats/);
  await expect(page.getByRole("link", { name: /Blogs/i })).toHaveAttribute("href", "/blog/");
});


test("N0ctane theme exposes its electric violet brand accent", async ({ page }) => {
  await page.goto("/");
  await page.locator("header.header [data-n0ct-theme-select]").selectOption("n0ctane");
  const tokens = await page.locator("html").evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      accent: style.getPropertyValue("--site-accent").trim(),
      secondary: style.getPropertyValue("--site-secondary").trim(),
    };
  });
  expect(tokens.accent).toBe("#20f5df");
  expect(tokens.secondary).toBe("#b66cff");
  await expect(page.locator(".portfolio-home__hero .glitch-wrapper")).toBeVisible();
});


test("the homepage has a semantic H1 and a valid top anchor", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "N0ctane" })).toBeVisible();
  await expect(page.locator("#_top")).toHaveCount(1);
});

test("the site remains readable when JavaScript is disabled", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:4321",
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 900 },
  });
  try {
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-site-loader]")).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name: "N0ctane" })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Curious by default/i })).toBeVisible();
  } finally {
    await context.close();
  }
});

test("unknown routes render the branded 404 page", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /404|page not found/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /back to the homepage/i })).toHaveAttribute("href", "/");
});

test("carousel autoplay stays paused while keyboard focus is inside the controls", async ({ page }) => {
  await page.goto("/");
  const viewport = page.locator("[data-project-viewport]");
  const next = page.locator("[data-project-next]");
  await next.focus();
  const before = await viewport.evaluate((element) => element.scrollLeft);
  await page.mouse.move(8, 8);
  await page.waitForTimeout(700);
  const after = await viewport.evaluate((element) => element.scrollLeft);
  expect(Math.abs(after - before)).toBeLessThanOrEqual(1);
});

test("same-page fragment links resolve on every portfolio route", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route.path);
    const missing = await page.locator("a[href*='#']").evaluateAll((anchors) => {
      return anchors.flatMap((anchor) => {
        const url = new URL((anchor as HTMLAnchorElement).href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) {
          return [];
        }
        const id = decodeURIComponent(url.hash.slice(1));
        return document.getElementById(id) ? [] : [{ href: url.href, text: anchor.textContent?.trim() }];
      });
    });
    expect(missing, `Broken same-page fragment link on ${route.path}`).toEqual([]);
  }
});

test("the loader restores the browser's previous scroll restoration setting", async ({ page }) => {
  await page.addInitScript(() => {
    history.scrollRestoration = "manual";
  });
  await page.goto("/");
  await expect(page.locator("[data-site-loader]")).toHaveClass(/is-dismissed/, { timeout: 10000 });
  await expect.poll(() => page.evaluate(() => history.scrollRestoration)).toBe("manual");
});


test("same-origin links resolve to generated pages across the site", async ({ page }) => {
  test.setTimeout(120_000);
  const destinations = new Set<string>();
  for (const route of routes) {
    await page.goto(route.path);
    const paths = await page.locator("a[href]").evaluateAll((anchors) => {
      return anchors.flatMap((anchor) => {
        const url = new URL((anchor as HTMLAnchorElement).href);
        return url.origin === location.origin ? [url.pathname + url.search] : [];
      });
    });
    for (const path of paths) destinations.add(path);
  }

  for (const destination of destinations) {
    const response = await page.context().request.get(new URL(destination, page.url()).toString());
    expect(response.ok(), `Internal destination did not resolve: ${destination}`).toBe(true);
  }
});

test("GitHub activity panel degrades gracefully when its image provider is unavailable", async ({ page }) => {
  await page.route("https://github-readme-stats.vercel.app/**", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("[data-github-stats]")).toBeHidden();
  await expect(page.locator("[data-github-stats-fallback]")).toBeVisible();
});

test("the loader obeys one fixed nine-second deadline when a hero image hangs", async ({ page }) => {
  test.setTimeout(20_000);
  await page.route("**/images/N0ctane-sitting.webp", () => new Promise<void>(() => {}));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const started = Date.now();
  await expect(page.locator("[data-site-loader]")).toHaveClass(/is-dismissed/, { timeout: 11_000 });
  expect(Date.now() - started).toBeLessThan(10_500);
  await expect(page.locator("html")).not.toHaveClass(/site-loading/);
});


test("light palettes keep accent and muted text at WCAG AA contrast on site surfaces", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  const paletteControl = page.locator("header.header [data-n0ct-theme-select]");
  const appearanceControl = page.locator("header.header [data-n0ct-mode-toggle]");

  for (const palette of ["soft", "n0ctane", "overdrive"]) {
    await paletteControl.selectOption(palette);
    await expect(root).toHaveAttribute("data-n0ct-theme", palette);
    await expect(root).toHaveAttribute("data-theme", "dark");
    await appearanceControl.click();
    await expect(root).toHaveAttribute("data-theme", "light");

    const result = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      const parse = (value: string): [number, number, number] | null => {
        const normalized = value.trim();
        const hex = normalized.match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1];
        if (hex?.length === 3) {
          return [
            Number.parseInt(hex[0] + hex[0], 16),
            Number.parseInt(hex[1] + hex[1], 16),
            Number.parseInt(hex[2] + hex[2], 16),
          ];
        }
        if (hex) {
          return [
            Number.parseInt(hex.slice(0, 2), 16),
            Number.parseInt(hex.slice(2, 4), 16),
            Number.parseInt(hex.slice(4, 6), 16),
          ];
        }
        const rgb = normalized.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*[, ]+\s*(\d+(?:\.\d+)?)\s*[, ]+\s*(\d+(?:\.\d+)?)/i);
        if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
        return null;
      };
      const luminance = (color: [number, number, number]) => {
        const channels = color.map((channel) => {
          const value = channel / 255;
          return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
      };
      const ratio = (foreground: string, background: string) => {
        const fg = parse(foreground);
        const bg = parse(background);
        if (!fg || !bg) return null;
        const a = luminance(fg);
        const b = luminance(bg);
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      };
      const backgrounds = ["--site-bg", "--site-surface", "--site-surface-raised"]
        .map((token) => styles.getPropertyValue(token).trim());
      const tokens = ["--site-accent", "--site-secondary", "--site-warm", "--site-muted"];
      const colors = Object.fromEntries(tokens.map((token) => [
        token,
        styles.getPropertyValue(token).trim(),
      ]));
      const ratios = Object.fromEntries(tokens.map((token) => {
        const foreground = styles.getPropertyValue(token).trim();
        const values = backgrounds.map((background) => ratio(foreground, background));
        return [token, values.some((value) => value === null) ? null : Math.min(...values as number[])];
      }));
      return { colors, backgrounds, ratios };
    });

    for (const [token, ratio] of Object.entries(result.ratios)) {
      expect(ratio, `${palette} ${token}; colors=${JSON.stringify(result.colors)}; backgrounds=${JSON.stringify(result.backgrounds)}`)
        .not.toBeNull();
      expect(ratio ?? 0, `${palette} ${token} contrast ratio`).toBeGreaterThanOrEqual(4.5);
    }

    await appearanceControl.click();
    await expect(root).toHaveAttribute("data-theme", "dark");
  }
});



test("all published routes have one H1, named links, and explicit image alternatives", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route.path);
    await expect(page.locator("h1")).toHaveCount(1);
    const audit = await page.evaluate(() => {
      const missingImageAlt = Array.from(document.querySelectorAll("img"))
        .filter((image) => !image.hasAttribute("alt"))
        .map((image) => image.getAttribute("src") ?? "(missing src)");
      const unnamedLinks = Array.from(document.querySelectorAll("a[href]"))
        .filter((anchor) => {
          const link = anchor as HTMLAnchorElement;
          const hasText = Boolean(link.textContent?.trim());
          const hasLabel = Boolean(link.getAttribute("aria-label")?.trim());
          const hasImageLabel = Array.from(link.querySelectorAll("img[alt]"))
            .some((image) => Boolean(image.getAttribute("alt")?.trim()));
          return !hasText && !hasLabel && !hasImageLabel;
        })
        .map((anchor) => (anchor as HTMLAnchorElement).href);
      return { missingImageAlt, unnamedLinks };
    });
    expect(audit.missingImageAlt, `Images without alt text on ${route.path}`).toEqual([]);
    expect(audit.unnamedLinks, `Links without an accessible name on ${route.path}`).toEqual([]);
  }
});
