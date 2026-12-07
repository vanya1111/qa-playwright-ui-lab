import { test, expect } from '@playwright/test';

// Варіант 10: /nested_frames – звертання до вмісту вкладених фреймів
// і перевірка тексту в кожному з них.
//
// Структура сторінки: frame-top (всередині frame-left, frame-middle,
// frame-right) і frame-bottom. Звичайні локатори сторінки вміст фреймів
// не бачать, тому спочатку звертаємося до фрейму через frameLocator().
test.describe('Вкладені фрейми', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/nested_frames');
  });

  test('три вкладені фрейми верхньої секції містять LEFT, MIDDLE і RIGHT', async ({
    page,
  }) => {
    const top = page.frameLocator('frame[name="frame-top"]');

    await expect(
      top.frameLocator('frame[name="frame-left"]').locator('body'),
    ).toHaveText('LEFT');
    await expect(
      top.frameLocator('frame[name="frame-middle"]').locator('#content'),
    ).toHaveText('MIDDLE');
    await expect(
      top.frameLocator('frame[name="frame-right"]').locator('body'),
    ).toHaveText('RIGHT');
  });

  test('нижній фрейм містить BOTTOM, а верхня секція складається з трьох фреймів', async ({
    page,
  }) => {
    await expect(
      page.frameLocator('frame[name="frame-bottom"]').locator('body'),
    ).toHaveText('BOTTOM');

    await expect(
      page.frameLocator('frame[name="frame-top"]').locator('frame'),
    ).toHaveCount(3);
  });
});
