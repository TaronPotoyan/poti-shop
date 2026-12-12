export const getDiscountPercent = (price: number, oldPrice?: number) =>
  oldPrice && oldPrice > price
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : 0;
