export class CartPage {
  constructor(page) {
    this.page = page;
    this.items = 'tr td:nth-child(2) p.product-name';
    this.totalAmount = '.totAmt';
    this.discountAmount = '.discountAmt';
    this.placeOrderBtn = 'text=Place Order';
  }

  async getItemCount() {
    return await this.page.locator(this.items).count();
  }

  async getItemsText() {
    return await this.page.locator(this.items).allTextContents();
  }

  async getTotal() {
    return parseFloat(await this.page.textContent(this.totalAmount));
  }

  async getDiscountedTotal() {
    return parseFloat(await this.page.textContent(this.discountAmount));
  }

  async placeOrder() {
    await this.page.click(this.placeOrderBtn);
  }
}
