// CartService.js
// Modul inti pengelolaan keranjang belanja PesenMakan.

export class CartService {
  constructor() {
    this.items = [];
  }

  addItem(product, qty = 1) {
    const existing = this.items.find((i) => i.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({ ...product, qty });
    }
  }

  removeItem(productId) {
    this.items = this.items.filter((i) => i.id !== productId);
  }

  updateQty(productId, qty) {
    const item = this.items.find((i) => i.id === productId);
    if (item) item.qty = qty;
  }

  calculateTotal() {
    const subtotal = this.items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
<<<<<<< HEAD
    if (this.items.some((item) => item.qty <= 0)) {
      throw new Error("Jumlah produk tidak valid, periksa kembali keranjang");
    }
    return subtotal;
=======
    const discount = subtotal >= 100000 ? subtotal * 0.1 : 0;
    return subtotal - discount;
>>>>>>> develop
  }

  clear() {
    this.items = [];
  }
}
