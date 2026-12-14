import { expect, test } from "@playwright/test";

const pages = [
  {
    path: "/",
    lang: "en",
    headline: /business idea into a web product/,
    sections: ["What I can build for you", "Selected work", "How we'll work together", "Tell me about your project"],
    switchTo: "Tiếng Việt",
  },
  {
    path: "/vi/",
    lang: "vi",
    headline: /ý tưởng kinh doanh của bạn/,
    sections: ["Mình có thể làm gì cho bạn", "Dự án tiêu biểu", "Mình làm việc với bạn thế nào", "Kể mình nghe về dự án của bạn"],
    switchTo: "English",
  },
];

for (const p of pages) {
  test.describe(`Home page (${p.lang})`, () => {
    test("shows the client-facing headline and SEO metadata", async ({ page }) => {
      await page.goto(p.path);
      await expect(page.locator("html")).toHaveAttribute("lang", p.lang);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.headline);
      await expect(page).toHaveTitle(/Full-Stack/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{60,}/);
      await expect(page.locator('link[rel="alternate"][hreflang="vi"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        p.lang === "vi" ? /opengraph-image-vi\.png$/ : /opengraph-image\.png$/,
      );

      const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
      expect(JSON.parse(jsonLd ?? "{}")).toMatchObject({ "@type": "Person", name: "Vo Dinh Thang" });
    });

    test("renders every main section", async ({ page }) => {
      await page.goto(p.path);
      for (const name of p.sections) {
        await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
      }
      await expect(page.getByRole("heading", { level: 3, name: "Tomova" })).toBeAttached();
    });

    test("language switch links to the other locale", async ({ page }) => {
      await page.goto(p.path);
      const link = page.getByRole("link", { name: p.switchTo }).first();
      const other = pages.find((o) => o !== p)!;
      await expect(link).toHaveAttribute("href", other.path);
    });

    test("page has no horizontal overflow", async ({ page }) => {
      await page.goto(p.path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test.describe("Home page", () => {
  test("skip link moves focus to main content", async ({ page, isMobile }) => {
    test.skip(isMobile, "Keyboard navigation is a desktop concern");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("external links open safely in a new tab", async ({ page }) => {
    await page.goto("/");
    const external = page.locator('a[target="_blank"]');
    const count = await external.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(external.nth(i)).toHaveAttribute("rel", /noopener/);
    }
  });

  test("Zalo and WhatsApp links use the right number", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href="https://zalo.me/0397284003"]').first()).toBeAttached();
    await expect(page.locator('a[href="https://wa.me/84397284003"]').first()).toBeAttached();
  });

  test("demo videos load lazily and exist", async ({ page, request }) => {
    await page.goto("/");
    const videos = page.locator("#work video");
    await expect(videos).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      const video = videos.nth(i);
      await expect(video).toHaveAttribute("poster", /\.jpg$/);
      const src = await video.getAttribute("src");
      const res = await request.head(src!);
      expect(res.ok()).toBeTruthy();
      expect(res.headers()["content-type"]).toContain("video/mp4");
    }
    // Nothing is fetched before the section is scrolled into view.
    await expect(videos.first()).toHaveAttribute("preload", "none");
  });

  test("app tabs switch panels by click and keyboard", async ({ page }) => {
    await page.goto("/");
    const tablist = page.getByRole("tablist", { name: "Applications in this product" });
    const tabs = tablist.getByRole("tab");
    await expect(tabs).toHaveCount(5);
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(page.getByRole("tabpanel").locator("video")).toHaveCount(3);

    await tablist.getByRole("tab", { name: "Traveler app" }).click();
    const panel = page.getByRole("tabpanel");
    await expect(panel).toContainText("Travelers");
    const shots = panel.locator("img");
    await expect(shots).toHaveCount(4);
    for (const src of await shots.evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).src))) {
      expect((await page.request.head(src)).ok()).toBeTruthy();
    }

    await shots.first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await tablist.getByRole("tab", { name: "Traveler app" }).focus();

    await page.keyboard.press("ArrowRight");
    await expect(tablist.getByRole("tab", { name: "Tour guide app" })).toBeFocused();
    await expect(tablist.getByRole("tab", { name: "Tour guide app" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Home");
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  });

  test("contact form opens WhatsApp with the details filled in", async ({ page, context }) => {
    // Don't hit the real WhatsApp site; just capture the URL the form opens.
    let opened = "";
    await context.route("https://wa.me/**", (route) => {
      opened = route.request().url();
      return route.fulfill({ body: "ok" });
    });
    await page.goto("/");
    const form = page.locator("form");
    await form.getByLabel("Your name").fill("Jane Founder");
    await form.getByLabel("Email").fill("jane@example.com");
    await form.getByLabel("Project type").selectOption("mvp");
    await form.getByLabel("Estimated budget").selectOption("1500-5000");
    await form.getByLabel("When do you need it?").selectOption("1m");
    await form.getByLabel("About your project").fill("A booking app for my spa.");

    await form.getByRole("button", { name: "Send via WhatsApp" }).click();
    await expect.poll(() => opened).not.toBe("");
    const url = decodeURIComponent(opened);
    expect(url).toContain("wa.me/84397284003");
    expect(url).toContain("Jane Founder");
    expect(url).toContain("MVP for a startup");
    expect(url).toContain("$1,500 – $5,000");
  });

  test("contact form requires the key fields", async ({ page }) => {
    await page.goto("/");
    let popped = false;
    page.on("popup", () => (popped = true));
    await page.locator("form").getByRole("button", { name: "Send via WhatsApp" }).click();
    await expect(page.locator("form").getByLabel("Your name")).toHaveJSProperty("validity.valueMissing", true);
    expect(popped).toBe(false);
  });
});

test.describe("Mobile", () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(!isMobile, "Only shown on small screens");
  });

  test("fixed contact bar is visible", async ({ page }) => {
    await page.goto("/");
    const bar = page.getByRole("navigation", { name: "Quick contact" });
    await expect(bar.getByRole("link", { name: /Zalo/ })).toBeVisible();
    await expect(bar.getByRole("link", { name: /WhatsApp/ })).toBeVisible();
  });

  test("menu opens, navigates and closes", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Open menu" });
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await menuButton.click();

    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link", { name: "Services" })).toBeVisible();
    await nav.getByRole("link", { name: "Services" }).click();

    await expect(page).toHaveURL(/#services$/);
    await expect(nav.getByRole("link", { name: "Services" })).toBeHidden();
  });

  test("Escape closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    const openButton = page.getByRole("button", { name: "Open menu" });
    await expect(openButton).toHaveAttribute("aria-expanded", "false");
    await expect(openButton).toBeFocused();
  });

  test("clicking outside closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link", { name: "Work" })).toBeVisible();
    const viewport = page.viewportSize()!;
    await page.mouse.click(viewport.width / 2, viewport.height - 160);
    await expect(nav.getByRole("link", { name: "Work" })).toBeHidden();
  });
});
