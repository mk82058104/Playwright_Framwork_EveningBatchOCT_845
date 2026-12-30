export async function fillInput(locator,value) {
    await locator.fill(value);

}

export async function clickOnEle(locator) {
    await locator.click();

}

export async function hoverOnEle(locator) {
    await locator.hover();
}

export async function selectOption(locator, value) {
    await locator.selectOption(value);
}

export async function checkEle(locator) {
    await locator.check();
}

export async function uncheckEle(locator) {
    await locator.uncheck();
}

export async function pressKey(locator, key) {
    await locator.press(key);
}

export async function doubleClick(locator) {
    await locator.dblclick();
}

export async function clearInput(locator) {
    await locator.clear();
}

export async function uploadFile(locator, files) {
    await locator.setInputFiles(files);
}

export async function waitForVisible(locator, options) {
    await locator.waitFor({ ...options, state: 'visible' });
}

export async function waitForHidden(locator, options) {
    await locator.waitFor({ ...options, state: 'hidden' });
}

export async function scrollIntoView(locator) {
    await locator.scrollIntoViewIfNeeded();
}