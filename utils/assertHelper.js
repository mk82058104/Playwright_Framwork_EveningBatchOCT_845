import { expect } from '@playwright/test';

/**
 * Assert that a locator has the expected text.
 *
 * @param {import('@playwright/test').Locator} locator - Locator to inspect.
 * @param {string | RegExp} expected - Exact text or regular expression to match.
 * @returns {Promise<void>} Resolves when the assertion passes.
 *
 * @example
 * await assertText(page.getByRole('heading'), 'Welcome');
 */
export async function assertText(locator, expected) {
    await expect(locator).toHaveText(expected);
}

/**
 * Assert that the page URL matches a regular expression.
 *
 * @param {import('@playwright/test').Page} page - Playwright page.
 * @param {string} value - Regular expression used to match the URL.
 * @returns {Promise<void>} Resolves when the assertion passes.
 *
 * @example
 * await assertUrl(page, '/dashboard');
 */
export async function assertUrl(page, value) {
    await expect(page).toHaveURL(new RegExp(value));
}

/**
 * Assert that a locator is visible.
 *
 * @param {import('@playwright/test').Locator} locator - Locator to inspect.
 * @returns {Promise<void>} Resolves when the assertion passes.
 *
 * @example
 * await assertVisible(page.getByRole('button', { name: 'Submit' }));
 */
export async function assertVisible(locator) {
    await expect(locator).toBeVisible();
}

/**
 * Assert that a locator is hidden or does not exist.
 *
 * @param {import('@playwright/test').Locator} locator - Locator to inspect.
 * @returns {Promise<void>} Resolves when the assertion passes.
 *
 * @example
 * await assertHidden(page.getByText('Loading'));
 */
export async function assertHidden(locator) {
    await expect(locator).toBeHidden();
}