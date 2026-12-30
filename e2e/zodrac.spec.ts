import AxeBuilder from "@axe-core/playwright";
import { type BrowserContext, devices, expect, type Page, test } from "@playwright/test";

const email = "mona@example.com";
const password = "a long test password";
let context: BrowserContext;
let page: Page;
const problems: string[] = [];

test.describe.configure({ mode: "serial" });
test.beforeAll(async ({ browser }) => {
  context = await browser.newContext({ locale: "en-GB", timezoneId: "Africa/Cairo" });
  page = await context.newPage();
  page.on("pageerror", (error) => problems.push(String(error)));
  page.on("console", (message) => {
    if (/Content Security Policy|Warning:|unique "key"/.test(message.text())) problems.push(message.text());
  });
});
test.afterAll(() => context.close());

const shot = async (name: string, of: Page = page) => {
  if (process.env.SHOTS) await of.screenshot({ path: `${process.env.SHOTS}/${name}.png` });
};
const card = (text: string) => page.getByRole("article").filter({ hasText: text });
const write = async (text: string) => {
  await page.getByLabel("Any thoughts?").fill(text);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByLabel("Any thoughts?")).toHaveValue("");
};
/** Selects words on the page the way a pointer would. */
const select = async (words: string) => {
  await expect(page.locator("[data-at]").filter({ hasText: words }).first()).toBeVisible();
  await page.evaluate((wanted) => {
    for (const piece of document.querySelectorAll("[data-at]")) {
      const at = piece.textContent!.indexOf(wanted);
      if (at < 0) continue;
      const range = document.createRange();
      range.setStart(piece.firstChild!, at);
      range.setEnd(piece.firstChild!, at + wanted.length);
      getSelection()!.removeAllRanges();
      getSelection()!.addRange(range);
      return;
    }
    throw new Error(`Not on the page: ${wanted}`);
  }, words);
};

test("the first person makes the owner's account", async () => {
  await page.goto("/");
  await expect(page.getByText("This is the first account")).toBeVisible();
  await page.getByLabel("Name").fill("Mona");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByLabel("Any thoughts?")).toBeVisible();
  await page.goto("/settings");
  await expect(page.getByLabel("Time zone")).toHaveValue("Africa/Cairo");
});

test("a draft survives closing the page, and is saved once", async () => {
  await page.goto("/");
  await page.getByLabel("Any thoughts?").fill("Ahmed needs the **final quote** before Tuesday. Ask Mona about shipping. #sales");
  await page.reload();
  await expect(page.getByLabel("Any thoughts?")).toHaveValue(/Ahmed needs/);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(card("Ahmed needs the final quote before Tuesday.")).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Tags" })).toContainText("sales");
});

test("words are kept when the server cannot be reached", async () => {
  await context.setOffline(true);
  await page.getByLabel("Any thoughts?").fill("Written on the train");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("alert")).toContainText("still here");
  await context.setOffline(false);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(card("Written on the train")).toHaveCount(1);
});

test("selected words become a task that remembers them", async () => {
  await select("Ask Mona about shipping");
  await page.getByRole("button", { name: "Make a task from the selected words" }).click();
  await expect(page.getByLabel("Title")).toHaveValue("Ask Mona about shipping");
  await page.getByLabel("First small step").fill("Find her number");
  await page.getByRole("dialog").getByRole("button", { name: "Make a task" }).click();
  await expect(card("Ahmed needs").getByRole("list", { name: "Tasks" })).toContainText("Ask Mona about shipping");

  await card("Ahmed needs").getByRole("link", { name: /Ask Mona about shipping/ }).click();
  await expect(page.locator("mark")).toHaveText("Ask Mona about shipping");
  await shot("task");
});

test("words are found in Arabic, and across bold text", async () => {
  await page.goto("/");
  await write("كلم أحمد بكرة عشان **عرض السعر** #مبيعات");
  await select("كلم أحمد بكرة");
  await page.getByRole("button", { name: "Make a task from the selected words" }).click();
  await expect(page.getByLabel("Title")).toHaveValue("كلم أحمد بكرة");
  await page.getByRole("dialog").getByRole("button", { name: "Cancel" }).click();

  // From the middle of plain text to the middle of bold text.
  await page.evaluate(() => {
    const pieces = [...document.querySelectorAll("[data-at]")];
    const plain = pieces.find((p) => p.textContent === "Ahmed needs the ")!.firstChild!;
    const bold = pieces.find((p) => p.textContent === "final quote")!.firstChild!;
    getSelection()!.setBaseAndExtent(plain, 6, bold, 5);
  });
  await page.getByRole("button", { name: "Make a task from the selected words" }).click();
  await expect(page.getByLabel("From these words")).toHaveText("needs the **final");
  await expect(page.getByLabel("Title")).toHaveValue("needs the final");
  await page.getByRole("dialog").getByRole("button", { name: "Cancel" }).click();
});

test("a checklist can be ticked, and a post answered, edited, archived and erased", async () => {
  await write("Before the quote\n- [ ] Copy the prices\n- [x] Find the old one");
  await page.getByRole("checkbox", { name: "Copy the prices" }).check();
  await expect(card("Before the quote")).toContainText("edited");
  await page.reload();
  await expect(page.getByRole("checkbox", { name: "Copy the prices" })).toBeChecked();

  await write("Secret plan");
  const options = card("Secret plan").getByRole("button", { name: "Options" });
  await options.click();
  await page.getByRole("menuitem", { name: "Open post" }).click();
  await page.getByLabel("Write a reply").fill("My answer");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(card("My answer")).toBeVisible();
  await page.goto("/");
  await expect(card("Secret plan")).toContainText("My answer");

  await options.click();
  await page.getByRole("menuitem", { name: "Move to archive" }).click();
  await expect(card("Secret plan")).toHaveCount(0);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(card("Secret plan")).toHaveCount(1);
  await options.click();
  await page.getByRole("menuitem", { name: "Erase for good" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Erase for good" }).click();
  await expect(card("Secret plan")).toHaveCount(0);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await shot("timeline");
});

test("search, tags and the calendar find posts", async () => {
  await page.getByLabel("Search").fill("train");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.getByRole("link", { name: "Clear filter" }).click();
  await page.getByRole("navigation", { name: "Tags" }).getByRole("link", { name: "sales" }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.locator(".days a").first().click();
  await expect(page.getByRole("article")).toHaveCount(4);
});

test("a task without a date comes back, and every answer can be undone", async () => {
  await page.goto("/tasks");
  for (const title of ["Renew my passport", "Compare desks", "Call the garage", "Sort the photos"]) {
    await page.getByLabel("Add a task").fill(title);
    await page.getByRole("button", { name: "Add", exact: true }).click();
    await expect(page.getByRole("link", { name: title })).toBeVisible();
  }
  // Four days later. The server's clock is not ours to move, so the database is.
  const { default: pg } = await import("../apps/server/node_modules/pg/lib/index.js" as string);
  const db = new pg.Client(process.env.DATABASE_URL);
  await db.connect();
  await db.query("update task set review_on = review_on - 4 where do_on is null and due_on is null");
  await db.end();

  await page.getByRole("link", { name: "Today" }).click();
  const back = page.locator("section").filter({ hasText: "Back for a look" });
  await expect(back.getByRole("listitem")).toHaveCount(3);
  await expect(page.getByText(/Still waiting for a turn: 2/)).toBeVisible();
  await shot("today");

  const first = back.getByRole("listitem").first();
  const title = await first.getByRole("link").textContent();
  await first.getByRole("button", { name: "Not now" }).click();
  await expect(back.getByRole("listitem")).toHaveCount(2);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(back.getByRole("listitem")).toHaveCount(3);
  await back.getByRole("listitem").filter({ hasText: title! }).getByRole("button", { name: "Today" }).click();
  await expect(page.getByRole("region", { name: "Now" })).toContainText(title!);

  await page.getByRole("link", { name: "Tasks", exact: true }).click();
  await page.getByRole("checkbox", { name: "Mark as done: Sort the photos" }).click();
  await expect(page.getByRole("link", { name: /^Done 1$/ })).toBeVisible();
  await shot("tasks");
});

test("a task can be edited, and waits for someone", async () => {
  await page.getByRole("link", { name: "Compare desks" }).click();
  await page.getByLabel("Due on").fill("2030-05-01");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText(/Open · Back/)).toContainText("2030");
  await page.getByRole("button", { name: "Wait for someone" }).click();
  await page.getByLabel("Check in on").fill("2030-04-01");
  await page.locator("form.inline").getByRole("button", { name: "Save" }).click();
  await expect(page.getByText(/Waiting · Back/)).toBeVisible();
});

test("every page passes the accessibility check, on a computer and a phone, in both languages", async ({ browser }) => {
  const phone = await browser.newContext({ ...devices["iPhone 13"], defaultBrowserType: undefined, storageState: await context.storageState() } as object);
  const small = await phone.newPage();
  const { posts } = await (await context.request.get(`/v1/spaces/${(await (await context.request.get("/v1/me")).json()).personal_space}/posts`)).json();
  const linked = posts.find((p: { records: unknown[] }) => p.records.length > 0);
  const paths = ["/", "/today", "/tasks", "/archive", "/settings", `/post/${linked.id}`, `/task/${linked.records[0].id}`];
  for (const language of ["en", "ar"]) {
    for (const view of [page, small]) {
      await view.goto("/");
      await view.evaluate((value) => localStorage.setItem("zodrac.language", value), language);
      for (const path of paths) {
        await view.goto(path);
        await expect(view.locator("main h1")).toHaveCount(1);
        await expect(view.locator("main").getByRole("status")).toHaveCount(0);
        const { violations } = await new AxeBuilder({ page: view }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0]!.html}`), `${path} ${language}`).toEqual([]);
        const spill = await view.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        expect(spill, `${path} is wider than the screen`).toBeLessThanOrEqual(0);
        await shot(`${view === small ? "phone" : "computer"}-${language}-${path.split("/")[1] || "timeline"}`, view);
      }
    }
  }
  await small.getByRole("button", { name: "القائمة" }).click();
  await shot("phone-ar-menu", small);
  await small.getByRole("dialog").getByRole("link", { name: "النهارده" }).click();
  await expect(small.getByRole("dialog")).toHaveCount(0);
  await phone.close();
  await page.evaluate(() => localStorage.setItem("zodrac.language", "en"));
});

test("the menu works from the keyboard", async () => {
  await page.goto("/");
  const options = page.getByRole("article").first().getByRole("button", { name: "Options" });
  await options.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem").first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem").nth(1)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(options).toBeFocused();
});

test("signing out closes the app, and no second account can be made", async () => {
  await page.getByRole("button", { name: "Account menu" }).click();
  await page.getByRole("menuitem", { name: "Sign out" }).click();
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Create an account" })).toHaveCount(0);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("not the right one");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert")).toContainText("not right");
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByLabel("Any thoughts?")).toBeVisible();
  expect(problems).toEqual([]);
});
