import { Page, expect } from "@playwright/test";

export class HomePage {
    constructor(private page: Page) {}

    private header = () => this.page.locator('#dashboard_header_container').getByText('Dashboard', { exact: true });
    private accountBtn = ()=> this.page.locator('a#global_nav_profile_link' );
    private attendanceLink = (linkText: string) =>
        this.page.locator(`//a[normalize-space(text())='${linkText}']`);
    async assertLoggedIn() {
      //  await this.page.waitForTimeout(10000)
        await expect(this.header()).toBeVisible({ timeout: 10000 });
    }
    async accountLogin() {
        await this.accountBtn().waitFor({ state: 'visible' });
        await expect(this.accountBtn()).toBeEnabled();
        await this.accountBtn().click();
        // await page.waitForTimeout(300); // tiny settle time for animation (not 10s)
        // await accountBtn.click();
    }
    async directingToAttendanceLink(str : string) {
        await this.attendanceLink(str).click();
        await this.page.waitForURL(/users\/121817\//, { timeout: 15000 });
    }

    async gotoHomePage(homepage :string) {
        // https://learn2.k12.com/
        await this.page.goto(`${homepage}`);
     }
}
