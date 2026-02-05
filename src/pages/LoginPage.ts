import { Page, expect } from "@playwright/test";

export class LoginPage {
    constructor(private page: Page) {}

    // Locators
    private usernameInput = () => this.page.getByRole('textbox', { name: 'Username' });
    private passwordInput = () => this.page.getByRole('textbox', { name: 'Password' });
    private loginButton = () => this.page.getByRole('button', { name: 'LOG IN' });

    async goto(baseUrl: string) {
        await this.page.goto(`${baseUrl}`);
    }

    async login(username: string, password: string) {
        await this.usernameInput().fill(username);
        await this.passwordInput().fill(password);
        await this.loginButton().click();
    }

    async assertLoginPageVisible() {
        await expect(this.loginButton()).toBeVisible();
    }
}
