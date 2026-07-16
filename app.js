import { CartService } from "./CartService.js";

const products = [
  { id: "p1", name: "Nasi Goreng Spesial", desc: "Nasi goreng, telur, ayam suwir", price: 22000 },
  { id: "p2", name: "Mie Ayam Bakso", desc: "Mie ayam dengan bakso sapi", price: 18000 },
  { id: "p3", name: "Sate Ayam (10 tusuk)", desc: "Sate ayam bumbu kacang", price: 25000 },
  { id: "p4", name: "Gado-Gado", desc: "Sayuran segar, bumbu kacang", price: 17000 },
  { id: "p5", name: "Es Teh Manis", desc: "Teh manis dingin", price: 5000 },
  { id: "p6", name: "Es Jeruk", desc: "Jeruk peras segar", price: 7000 },
];

const cart = new CartService();

const productGrid = document.getElementById("product-grid");
const cartList = document.getElementById("cart-list");
const cartEmpty = document.getElementById("cart-empty");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutMessage = document.getElementById("checkout-message");

function formatRupiah(value) {
  return "Rp " + value.toLocaleString("id-ID");
}

function renderProducts() {
  productGrid.innerHTML = "";
  for (const product of products) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <span class="name">${product.name}</span>
      <p class="desc">${product.desc}</p>
      <span class="price">${formatRupiah(product.price)}</span>
      <button class="add-btn" data-id="${product.id}">Tambah ke keranjang</button>
    `;
    productGrid.appendChild(card);
  }
}

function renderCart() {
  cartList.innerHTML = "";
  checkoutMessage.textContent = "";
  checkoutMessage.className = "checkout-message";

  if (cart.items.length === 0) {
    cartEmpty.style.display = "block";
  } else {
    cartEmpty.style.display = "none";
    for (const item of cart.items) {
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        <span>${item.name}</span>
        <div class="qty-controls">
          <button data-action="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button data-action="inc" data-id="${item.id}">+</button>
        </div>
      `;
      cartList.appendChild(li);
    }
  }

  let subtotal = 0;
  try {
    subtotal = cart.calculateTotal();
  } catch (err) {
    checkoutMessage.textContent = err.message;
    checkoutMessage.className = "checkout-message error";
  }

  cartSubtotal.textContent = formatRupiah(subtotal);
  cartTotal.textContent = formatRupiah(subtotal);
}

productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  const product = products.find((p) => p.id === btn.dataset.id);
  cart.addItem(product, 1);
  renderCart();
});

cartList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const item = cart.items.find((i) => i.id === btn.dataset.id);
  if (!item) return;

  if (btn.dataset.action === "inc") {
    cart.updateQty(item.id, item.qty + 1);
  } else {
    const nextQty = item.qty - 1;
    if (nextQty <= 0) {
      cart.removeItem(item.id);
    } else {
      cart.updateQty(item.id, nextQty);
    }
  }
  renderCart();
});

checkoutBtn.addEventListener("click", () => {
  try {
    const total = cart.calculateTotal();
    checkoutMessage.textContent = `Checkout berhasil! Total ${formatRupiah(total)}`;
    checkoutMessage.className = "checkout-message success";
  } catch (err) {
    checkoutMessage.textContent = err.message;
    checkoutMessage.className = "checkout-message error";
  }
});

renderProducts();
renderCart();
