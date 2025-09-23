import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { PlaywrightWrapper } from '../utils/wrapper';
import { createLogger } from '../utils/logger';

const logger = createLogger('googleSearchPage');

const getWrapper = (world: any): PlaywrightWrapper => new PlaywrightWrapper(world.page, world.context);

Given('user navigates to Google homepage', async function () {
    const wrapper = getWrapper(this);
    await wrapper.navigateTo('https://www.google.com');
    logger.info('Navigated to Google homepage');
});

When('user enters {string} in search box', async function (searchQuery: string) {
    const wrapper = getWrapper(this);
    await wrapper.fill('textarea[title="Search"]', searchQuery);
    logger.info(`Entered search query: ${searchQuery}`);
});

When('user clicks on search button', async function () {
    const wrapper = getWrapper(this);
    await wrapper.page.keyboard.press('Enter');
    logger.info('Pressed Enter to search');
});

Then('user should see search results', async function () {
    const wrapper = getWrapper(this);
    await wrapper.page.waitForSelector('#search');
    const resultsPresent = await wrapper.page.isVisible('#search');
    expect(resultsPresent).to.be.true;
    logger.info('Search results are displayed');
});
