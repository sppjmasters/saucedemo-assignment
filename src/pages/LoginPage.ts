import { Page, Locator } from 'playwright';

export class LoginPage {
   page: Page;
   username: Locator;
   password: Locator;
   loginButton: Locator;
   errorMessage: Locator;
   rahulLoginButton:Locator;
   loginemail:Locator;
   loginpassword:Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
    this.rahulLoginButton = page.locator('#login');
    this.loginemail = page.locator('#userEmail');
    this.loginpassword = page.locator('#userPassword');
  }

  async goto(baseUrl: string): Promise<void> {
    await this.page.goto(baseUrl);
  }

  async fillCredentials(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
  }
  async fillCredentialsrahulshetty(username: string, password: string): Promise<void> {
    await this.loginemail.fill(username);
    await this.loginpassword.fill(password);
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }
async clickRahulLogin():Promise<void>{
    await this.rahulLoginButton.click();
}
  /** Convenience wrapper for callers that don't need the fill/submit split (e.g. looping steps). */
  async login(username: string, password: string): Promise<void> {
    await this.fillCredentials(username, password);
    await this.submit();
  }

  async getErrorText(): Promise<string> {
    return (await this.errorMessage.textContent())?.trim() ?? '';
  }

  async isOnLoginPage(): Promise<boolean> {
    return this.loginButton.isVisible();
  }
}
