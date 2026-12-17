// ==========================================
// 1. YOUR STORE & WHATSAPP SETTINGS
// ==========================================
// IMPORTANT: Use country code with NO "+" and NO spaces or dashes.
// Example for Malaysia (+60 12-345 6789): "60123456789"
const WHATSAPP_NUMBER = "60123456789";
const STORE_NAME = "YOUR BRAND NAME";
const CURRENCY = "RM";

// ==========================================
// 2. YOUR CLOTHES INVENTORY
// ==========================================
// Copy & paste a block inside { ... } to add more items.
const PRODUCTS = [
  {
    name: "MA-1 Flight Bomber Jacket",
    category: "Jackets",
    size: "L",
    condition: "9/10 Vintage",
    price: 280,
    image: "https://via.placeholder.com/400x500/181b20/9ca3af?text=Add+Photo+1"
  },
  {
    name: "Retro Sherpa Fleece Jacket",
    category: "Jackets",
    size: "M",
    condition: "8.5/10",
    price: 220,
    image: "https://via.placeholder.com/400x500/181b20/9ca3af?text=Add+Photo+2"
  },
  {
    name: "Vintage Plaid Flannel Shirt",
    category: "Tops",
    size: "XL",
    condition: "9/10",
    price: 95,
    image: "https://via.placeholder.com/400x500/181b20/9ca3af?text=Add+Photo+3"
  },
  {
    name: "Relaxed Carpenter Denim",
    category: "Bottoms",
    size: "32",
    condition: "9/10",
    price: 150,
    image: "https://via.placeholder.com/400x500/181b20/9ca3af?text=Add+Photo+4"
  }
];

// ==========================================
// 3. AUTOMATIC STORE & WHATSAPP LOGIC
// ==========================================
document.getElementById("store-name").textContent = STORE_NAME;
document.getElementById("footer-brand").textContent = STORE_NAME;
document.getElementById("year").textContent = new Date().getFullYear();

// Floating general inquiry button
const generalMsg = encodeURIComponent(`Hi ${STORE_NAME}! I'd like to ask about your available clothes.`);
document.getElementById("floating-wa").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${generalMsg}`;

const grid = document.getElementById("product-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProducts(category) {
  grid.innerHTML = "";
  const filtered = category === "all"
    ? PRODUCTS
    : PRODUCTS.filter(item => item.category === category);

  filtered.forEach(item => {
    const message = encodeURIComponent(
      `Hi ${STORE_NAME}! I'm interested in buying:\n` +
      `• Item: ${item.name}\n` +
      `• Size: ${item.size}\n` +
      `• Price: ${CURRENCY} ${item.price}\n` +
      `Is this still available?`
    );
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="product-img" loading="lazy" />
      <div class="product-info">
        <div class="product-meta">
          <span>Size ${item.size}</span>
          <span>${item.condition}</span>
        </div>
        <h2 class="product-title">${item.name}</h2>
        <div class="product-price">${CURRENCY} ${item.price}</div>
        <a href="${waLink}" target="_blank" class="wa-btn">Order via WhatsApp</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

renderProducts("all");
