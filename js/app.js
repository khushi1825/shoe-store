function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  const cart = getCart();
  const product = products.find(p => p.id === id);

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({...product, quantity: 1});
  }

  saveCart(cart);
  alert("Added to cart!");
}

function renderProducts() {
  const container = document.getElementById("product-list");

  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderProducts);


function renderProductDetail() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const product = products.find(p => p.id === id);

  container.innerHTML = `
    <div class="product-detail">
      <img src="${product.image}">
      <div>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <h3>₹${product.price}</h3>
        <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");
  if (!container) return;

  const cart = getCart();
  let total = 0;

  container.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="cart-item">
        <div>${item.name} (x${item.quantity})</div>
        <div>₹${item.price * item.quantity}</div>
      </div>
    `;
  }).join("");

  totalElement.textContent = "₹" + total;
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderProductDetail();
  renderCart();
});
