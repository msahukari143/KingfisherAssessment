export class PromoCodePage {
  constructor(page) {
    this.page = page;
    this.promoInput = '.promoCode';
    this.promoBtn = '.promoBtn';
    this.promoInfo = '.promoInfo';
  }

  async applyPromo(code) {
    await this.page.fill(this.promoInput, code);
    await this.page.click(this.promoBtn);
    return await this.page.textContent(this.promoInfo);
  }
}
