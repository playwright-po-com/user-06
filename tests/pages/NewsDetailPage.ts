import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/app.config';
import { SearchablePage } from './base/SearchablePage';

/**
 * Page Object сторінки детальної новини `/news/:id`.
 */
export class NewsDetailPage extends SearchablePage {
  private readonly newsPage: Locator;
  private readonly title: Locator;
  private readonly date: Locator;
  private readonly content: Locator;

  constructor(page: Page) {
    super(page);

    this.newsPage = page.locator('.news-page');
    this.title = this.newsPage.locator('#major-title');
    this.date = this.newsPage.locator('.content-title');
    this.content = this.newsPage.locator('.content-text');
  }

  async gotoNewsDetailPage(id: number): Promise<void> {
    await this.open(ROUTES.newsDetail(id));
  }

  getRootLocator(): Locator {
    return this.newsPage;
  }

  getTitleLocator(): Locator {
    return this.title;
  }

  getDateLocator(): Locator {
    return this.date;
  }

  getContentLocator(): Locator {
    return this.content;
  }
}