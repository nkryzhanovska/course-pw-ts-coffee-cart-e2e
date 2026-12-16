import {test, expect} from "@playwright/test";

const uniqueEmail = () => `student-${Math.random()}@example.com`;
const uniqueUserName = () => `student-${Math.random()}`;

let user = {
    userName: 'nata',
    userPassword: 'nata1234',
    userEmail: 'nata@example.com',
    invalidUserName: 'invalidUser',
    invalidUserPassword: 'short'
};

test.describe('Registration', { tag: '@auth'}, () => {
    test('user registered successfully with valid credentials', async ({ page }) => {
        const userName = uniqueUserName();
        const userEmail = uniqueEmail();
        await page.goto(`/register`);
        await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
        await page.getByTestId('auth-username').fill(userName);
        await page.getByTestId('auth-email').fill(userEmail);
        await page.getByTestId('auth-password').fill(user.userPassword);
        await page.getByTestId('register-confirm-password').fill(user.userPassword);
        await page.getByText('A colleague recommended it').click();
        await page.getByTestId('register-terms').check();
        await expect(page.getByTestId('auth-submit')).toBeVisible();
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('nav-profile')).toContainText(userName);
        await expect(page.getByTestId('nav-profile')).toHaveAttribute('href', '/articles/profile/' + userName);
    });

    test('user registered with already used credentials', async ({ page }) => {
        await page.goto(`/register`);
        await page.getByTestId('auth-username').fill(user.userName);
        await page.getByTestId('auth-email').fill(user.userEmail);
        await page.getByTestId('auth-password').fill(user.userPassword);
        await page.getByTestId('register-confirm-password').fill(user.userPassword);
        await page.getByTestId('register-terms').check();
        await page.getByTestId('auth-submit').click();
        await page.goto(`/register`);
        await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
        await page.getByTestId('auth-username').fill(user.userName);
        await page.getByTestId('auth-email').fill(user.userEmail);
        await page.getByTestId('auth-password').fill(user.userPassword);
        await page.getByTestId('register-confirm-password').fill(user.userPassword);
        await page.getByText('A colleague recommended it').click();
        await page.getByTestId('register-source-friend').check();
        await page.getByTestId('register-terms').check();
        await expect(page.getByTestId('auth-submit')).toBeVisible();
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages')).toContainText('body email або username вже зайняті');
    });

    test('user registered with invalid credentials', async ({ page }) => {
        await page.goto(`/register`);
        await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
        await page.getByTestId('auth-username').fill(user.invalidUserName);
        await page.getByTestId('auth-email').fill(uniqueEmail());
        await page.getByTestId('auth-password').fill(user.invalidUserPassword);
        await page.getByTestId('register-confirm-password').fill(user.invalidUserPassword);
        await page.getByText('A colleague recommended it').click();
        await page.getByTestId('register-source-friend').check();
        await page.getByTestId('register-terms').check();
        await expect(page.getByTestId('auth-submit')).toBeVisible();
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages')).toContainText('password пароль має містити щонайменше 6 символів');
    });
});

test.describe('Login', { tag: '@auth'}, () => {
    test('user logged in successfully with valid credentials', async ({ page }) => {
        await page.goto(`/login`);
        await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
        await page.getByTestId('auth-email').fill(user.userEmail);
        await page.getByTestId('auth-password').fill(user.userPassword);
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('nav-profile')).toContainText(user.userName);
    });
    
    test('user logged in with invalid password', async ({ page }) => {
        await page.goto(`/login`);
        await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
        await page.getByTestId('auth-email').fill(user.userEmail);
        await page.getByTestId('auth-password').fill(user.invalidUserPassword);
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages').getByRole('paragraph')).toContainText('email or password неправильні');
    });

    test('user logged with not registered user', async ({ page }) => {
        await page.goto(`/login`);
        const userName = uniqueUserName();
        const userEmail = uniqueEmail();
        await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
        await page.getByTestId('auth-email').fill(userEmail);
        await page.getByTestId('auth-password').fill(user.invalidUserPassword);
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages').getByRole('paragraph')).toContainText('email or password неправильні');
    });
});