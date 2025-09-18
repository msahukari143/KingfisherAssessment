export class HomePage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = (veg) => `//h4[contains(text(),'${veg}')]/../div/button`;
    this.cartIcon = "img[alt='Cart']";
    this.proceedToCheckoutBtn = "text=PROCEED TO CHECKOUT";
  }

  async goto() {
   // await this.page.goto('/');
   await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/');
  }

  async addVegetables(veggies) {
    for (const veg of veggies) {
      // click add to cart for each vegetable
      await this.page.click(this.addToCartButton(veg));
    }
  }

  async openCart() {
    await this.page.waitForTimeout(2000); 
    await this.page.click(this.cartIcon);
    await this.page.click(this.proceedToCheckoutBtn);
    await this.page.waitForTimeout(2000);
  }
}
