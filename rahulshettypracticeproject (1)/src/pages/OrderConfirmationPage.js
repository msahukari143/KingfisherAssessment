export class OrderConfirmationPage {
  constructor(page) {
    this.page = page;
    this.countrySelect = 'select';
    this.termsCheckbox = '//input[@type="checkbox"]';
    this.proceedBtn = 'text=Proceed';
  }

  async completeOrder() {
    await this.page.selectOption(this.countrySelect, { label: 'India' });
    await this.page.click(this.termsCheckbox);
    await this.page.click(this.proceedBtn);
  }
}
