import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { CartPage } from '../pages/CartPage.js';
import { PromoCodePage } from '../pages/PromoCodePage.js';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage.js';
import testData from '../testdata/testdata.json' assert { type: 'json' };

//test.describe('E2E Checkout Flow', () => {

  test('1st testcase - valid promo code', async ({ page }) => {
    const home = new HomePage(page);
    const cart = new CartPage(page);
    const promo = new PromoCodePage(page);
    const order = new OrderConfirmationPage(page);

    await home.goto();
    await home.addVegetables(testData.vegetablesList);
    await home.openCart();

    const itemCount = await cart.getItemCount();
    expect(itemCount).toBe(5); // making sure 5 items were added

    const promoMsg = await promo.applyPromo(testData.validPromo);
    expect(promoMsg).toContain('Code applied'); // success message

    const total = await cart.getTotal();
    const discounted = await cart.getDiscountedTotal();
    expect(discounted).toBeLessThan(total); // discount applied

    await cart.placeOrder();
    await order.completeOrder();
  });

  test('2nd testcase-invalid code', async ({ page }) => {
    const home = new HomePage(page);
    const cart = new CartPage(page);
    const promo = new PromoCodePage(page);

    await home.goto();
    await home.addVegetables(testData.vegetablesList);
    await home.openCart();

    const promoMsg = await promo.applyPromo(testData.invalidPromo);
    expect(promoMsg).toBe('Invalid code ..!'); // error case
  });

//});
