// Problem: Apply Discount Every n Orders
// Time: O(m)
// Space: O(1)

class Cashier {
  constructor(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.count = 0;
    this.priceMap = new Map();
    for (let i = 0; i < products.length; i++) {
      this.priceMap.set(products[i], prices[i]);
    }
  }

  getBill(product, amount) {
    this.count++;

    let total = 0;
    for (let i = 0; i < product.length; i++) {
      total += this.priceMap.get(product[i]) * amount[i];
    }

    if (this.count % this.n === 0) {
      total = total * (100 - this.discount) / 100;
    }
    return total;
  }
}
