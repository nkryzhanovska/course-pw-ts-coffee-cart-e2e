import {test, expect} from "@playwright/test";

const uniqueEmail = () => `student-${Math.random()}@example.com`;
const uniqueUserName = () => `student-${Math.random()}`;

const user = {
    userName: 'nata',
    userPassword: 'nata1234',
    userEmail: 'nata@example.com',
    invalidUserName: 'invalidUser',
    invalidUserPassword: 'short'
};

test.describe('Registration', { tag: '@auth'}, () => {
    test('user registered successfully with valid credentials', async ({ page, baseURL }) => {
        const userName = uniqueUserName();
        const userEmail = uniqueEmail();
        await page.goto(`${baseURL}/register`);
        await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
        await page.getByTestId('auth-username').fill(userName);
        await page.getByTestId('auth-email').fill(userEmail);
        await page.getByTestId('auth-password').fill(user.userPassword);
        await page.getByTestId('register-confirm-password').fill(user.userPassword);
        await page.getByTestId('register-terms').check();
        await expect(page.getByTestId('auth-submit')).toBeVisible();
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('nav-profile')).toContainText(userName);
        await expect(page.getByTestId('nav-profile')).toHaveAttribute('href', '/articles/profile/' + userName);
    });

    test('user registered with already used credentials', async ({ page, baseURL }) => {
        await page.goto(`${baseURL}/register`);
        await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
        await page.getByTestId('auth-username').fill(user.userName);
        await page.getByTestId('auth-email').fill(user.userEmail);
        await page.getByTestId('auth-password').fill(user.userPassword);
        await page.getByTestId('register-confirm-password').fill(user.userPassword);
        await page.getByTestId('register-terms').check();
        await expect(page.getByTestId('auth-submit')).toBeVisible();
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages')).toContainText('body email або username вже зайняті');
    });

    test('user registered with invalid credentials', async ({ page, baseURL }) => {
        await page.goto(`${baseURL}/register`);
        await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
        await page.getByTestId('auth-username').fill(user.invalidUserName);
        await page.getByTestId('auth-email').fill(uniqueEmail());
        await page.getByTestId('auth-password').fill(user.invalidUserPassword);
        await page.getByTestId('register-confirm-password').fill(user.invalidUserPassword);
        await page.getByTestId('register-terms').check();
        await expect(page.getByTestId('auth-submit')).toBeVisible();
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages')).toContainText('password пароль має містити щонайменше 6 символів');
    });
});

test.describe('Login', { tag: '@auth'}, () => {
    test('user logged in successfully with valid credentials', async ({ page, baseURL }) => {
        await page.goto(`${baseURL}/login`);
        await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
        await page.getByTestId('auth-email').fill(user.userEmail);
        await page.getByTestId('auth-password').fill(user.userPassword);
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('nav-profile')).toContainText(user.userName);
    });

    test('user logged in with invalid password', async ({ page, baseURL }) => {
        await page.goto(`${baseURL}/login`);
        await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
        await page.getByTestId('auth-email').fill(user.userEmail);
        await page.getByTestId('auth-password').fill(user.invalidUserPassword);
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages').getByRole('paragraph')).toContainText('email or password неправильні');
    });

    test('user logged with not registered user', async ({ page, baseURL }) => {
        await page.goto(`${baseURL}/login`);
        const userEmail = uniqueEmail();
        await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
        await page.getByTestId('auth-email').fill(userEmail);
        await page.getByTestId('auth-password').fill(user.invalidUserPassword);
        await page.getByTestId('auth-submit').click();
        await expect(page.getByTestId('error-messages').getByRole('paragraph')).toContainText('email or password неправильні');
    });
});