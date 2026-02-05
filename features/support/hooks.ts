import { Before, After, Status, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { CustomWorld } from "./world";
import { loginViaApi } from "../../src/utils/apiAuth";
import { loadFixture } from "../../src/utils/dataLoader";

setDefaultTimeout(60 * 1000);

const users = loadFixture<any>("users.json");

const OKTA_BASE_URL = "https://login.k12.com";  // <- Okta domain
// Your app base URL (learn2.k12.com)
const APP_BASE_URL = process.env.BASE_URL!;

Before({ tags: "@login" }, async function (this: CustomWorld) {
    this.browser = await chromium.launch({ headless: false, slowMo: 100 });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    // ensure starting state is logged out
    await this.context.clearCookies();
});
Before({ tags: "not @login" }, async function (this: CustomWorld) {
    this.browser = await chromium.launch({ headless: false, slowMo: 100 })
    this.context = await this.browser.newContext({
        viewport: null
    });

    this.page = await this.context.newPage();

    // 1) Get Okta sessionToken via API
    const authResponse = await loginViaApi(
        OKTA_BASE_URL,
        users.validUser.username,
        users.validUser.password
    );

    const sessionToken = authResponse.sessionToken;

    // 2) Use sessionToken in BROWSER to set Okta session cookies
    const redirectUrl = `${APP_BASE_URL}/`; // or dashboard landing URL
    const sessionRedirect =
        `${OKTA_BASE_URL}/login/sessionCookieRedirect` +
        `?token=${encodeURIComponent(sessionToken)}` +
        `&redirectUrl=${encodeURIComponent(redirectUrl)}`;

    await this.page.goto(sessionRedirect, { waitUntil: "networkidle" });

    // 3) Optional: verify not stuck on login
    if (this.page.url().includes("login")) {
        throw new Error(`Still on login after auth. Current URL: ${this.page.url()}`);
    }
});

After(async function (this: CustomWorld, { result }) {
    try {
        if (result?.status === Status.FAILED) {
            const screenshot = await this.page.screenshot({ fullPage: true });
            await this.attach(screenshot, "image/png");
        }
    } finally {
        await this.page?.close().catch(() => {});
        await this.context?.close().catch(() => {});
        await this.browser?.close().catch(() => {});
    }
});
