import { test, expect } from '@playwright/test';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { NewsPage } from './pages/NewsPage';

test.describe('News (POM + Component Object)', () => {
  test('News page shows title and first article', async ({ page }) => {
    const newsPage = new NewsPage(page);

    await newsPage.gotoNewsPage();

    const firstNews = newsPage.getNewsList().getFirstCard();

    await expect(newsPage.getPageTitleLocator()).toBeVisible();
    await expect(firstNews.getTitleLocator()).toHaveText(
      'Зимові канікули з користю: гуртки, що працюють у грудні-січні',
    );
    await expect(firstNews.getDateLocator()).toHaveText('15.12.2025');
  });

  test('Open news details from list card', async ({ page }) => {
    const newsPage = new NewsPage(page);

    await newsPage.gotoNewsPage();

    const firstNews = newsPage.getNewsList().getFirstCard();

    await firstNews.openDetails();

    const newsDetailPage = new NewsDetailPage(page);
    await newsDetailPage.waitForLoad();

    await expect(page).toHaveURL(/\/news\/8\/?$/);
    await expect(newsDetailPage.getTitleLocator()).toHaveText(
      'Зимові канікули з користю: гуртки, що працюють у грудні-січні',
    );
    await expect(newsDetailPage.getContentLocator()).toContainText('Зимові канікули');
  });

  test('Pagination changes news list', async ({ page }) => {
    const newsPage = new NewsPage(page);

    await newsPage.gotoNewsPage();

    await expect(newsPage.getNewsList().getFirstCard().getTitleLocator()).toHaveText(
      'Зимові канікули з користю: гуртки, що працюють у грудні-січні',
    );

    await newsPage.goToPage(2);
    await newsPage.waitForNewsLoaded();

    await expect(newsPage.getNewsList().getFirstCard().getTitleLocator()).toHaveText(
      'Марафон «Навчай українською»: освіта без кордонів',
    );
  });
});