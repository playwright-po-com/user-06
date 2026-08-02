import { type Locator, type Page } from '@playwright/test';
import { BaseComponent } from '../../pages/base/BaseComponent';
import { NewsCard } from './NewsCard';
import { expect } from '@playwright/test';


export class NewsList extends BaseComponent {
  private readonly cards: Locator;

  constructor(page: Page) {
    super(page, page.locator('.news-content'));

    this.cards = this.root.locator('#newsContainer');
  }

  async waitForLoaded(): Promise<void> {
    await expect(this.root).toBeVisible();
    await expect(this.cards.first()).toBeVisible();
  }

  getFirstCard(): NewsCard {
    return new NewsCard(this.page, this.cards.first());
  }

  getCard(index: number): NewsCard {
    return new NewsCard(this.page, this.cards.nth(index));
  }

  async getCardByTitle(title: string): Promise<NewsCard> {
    const count = await this.cards.count();

    for (let i = 0; i < count; i++) {
      const card = this.getCard(i);

      if ((await card.getTitleText()) === title) {
        return card;
      }
    }

    throw new Error(`News card with title "${title}" was not found.`);
  }

  getCardsLocator(): Locator {
    return this.cards;
  }
}