// ==========================================
// 1. EDIT YOUR SHOP & OWNER DETAILS HERE
// ==========================================
const SHOP_INFO = {
  shopName: "VELVET CONFECTIONERY",
  taglineSub: "FRESH CAKES, BAKERY & SNACKS • EST. 2026",
  ownerName: "Shourya",                        // Your Name
  ownerGmail: "velvetconfectionery@gmail.com", // Your Gmail
  whatsappNumber: "919876543210",              // Your WhatsApp number (91 + 10 digits)
  whatsappDisplay: "+91 98765 43210",
  address: "Vaishali, Ghaziabad, UP",
  hours: "Open Daily: 9:30 AM – 10:00 PM",
  ownerPassword: "sweet"                       // Secret password to unlock Owner Studio
};

// Pre-loaded Confectionery & Bakery Catalog (Customers see this immediately!)
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Butter Jeera Bakery Cookies",
    category: "Cookies",
    weight: "250G PACK",
    price: 140,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=80",
    description: "Crisp, melt-in-mouth roasted cumin shortbread cookies baked fresh every morning.",
    inStock: true
  },
  {
    id: 2,
    name: "Belgian Dark Chocolate Truffle Box",
    category: "Chocolates",
    weight: "12 PCS BOX",
    price: 550,
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=700&q=80",
    description: "Hand-rolled 70% dark couverture chocolate ganache dusted with Dutch cocoa.",
    inStock: true
  },
  {
    id: 3,
    name: "Kinder Joy Surprise Egg",
    category: "Chocolates",
    weight: "20G SINGLE EGG",
    price: 45,
    image: "https://images.unsplash.com/photo-1582176604856-e824b4736522?auto=format&fit=crop&w=700&q=80",
    description: "Dual-half treat with creamy milk-cocoa layers, two crispy wafer balls & a surprise toy.",
    inStock: true
  },
  {
    id: 4,
    name: "Haldiram's Aloo Bhujia",
    category: "Namkeen & Snacks",
    weight: "200G PACK",
    price: 53,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
    description: "Crispy golden potato and gram flour strands seasoned with tangy, mildly spiced masala.",
    inStock: true
  },
  {
    id: 5,
    name: "Roasted Almond & Chocochip Biscotti",
    category: "Cookies",
    weight: "200G JAR",
    price: 220,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80",
    description: "Twice-baked crunchy California almond cookies studded with dark chocolate chips.",
    inStock: true
  },
  {
    id: 6,
    name: "Ajwain & Methi Crispy Mathri",
    category: "Namkeen & Snacks",
    weight: "300G PACK",
    price: 120,
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=700&q=80",
    description: "Flaky, savory tea-time crackers kneaded with carom seeds and kasuri methi.",
    inStock: true
  },
  {
    id: 7,
    name: "Rasmalai Pistachio Jar Cake",
    category: "Pastries & Cakes",
    weight: "250ML GLASS JAR",
    price: 190,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=700&q=80",
    description: "Saffron milk-soaked sponge layered with cardamom cream and roasted Iranian pistachios.",
    inStock: true
  },
  {
    id: 8,
    name: "Alphonso Mango & Mixed Fruit Juice",
    category: "Drinks & Essentials",
    weight: "1 LITRE PACK",
    price: 110,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=700&q=80",
    description: "Chilled pulpy Alphonso mango refreshment—perfect for birthdays and party combos.",
    inStock: true
  }
];

// Populate Home Page Owner Details
document.title = `${SHOP_INFO.shopName} | Fresh Cakes, Bakery & Confectionery`;
document.getElementById("nav-shop-name").textContent = SHOP_INFO.shopName;
document.getElementById("nav-shop-sub").textContent = SHOP_INFO.taglineSub;
document.getElementById("footer-shop-name").textContent = SHOP_INFO.shopName;
document.getElementById("display-owner-name").textContent = SHOP_INFO.ownerName;
document.getElementById("display-address").textContent = `📍 ${SHOP_INFO.address}`;
document.getElementById("display-hours").textContent = SHOP_INFO.hours;

const waLink = document.getElementById("display-whatsapp");
waLink.textContent = SHOP_INFO.whatsappDisplay;
waLink.href = `https://wa.me/${SHOP_INFO.whatsappNumber}`;

const mailLink = document.getElementById("display-email");
mailLink.textContent = SHOP_INFO.ownerGmail;
mailLink.href = `mailto:${SHOP_INFO.ownerGmail}`;

// State
let products = JSON.parse(localStorage.getItem("velvet_products")) || DEFAULT_PRODUCTS;
let cart = JSON.parse(localStorage.getItem("velvet_cart")) || [];
let isOwnerLoggedIn = false;
let activeCategory = "All";
let searchQuery = "";

// ==========================================
// 2. LIVE INTERACTIVE SVG CAKE STUDIO
// ==========================================
let selectedWeightPrice = 650;
let selectedWeightLabel = "1 Pound • Serves 4–6";

const spongeSelect = document.getElementById("studio-sponge");
const frostingSelect = document.getElementById("studio-frosting");
const dripSelect = document.getElementById("studio-drip");
const dietSelect = document.getElementById("studio-diet");
const msgInput = document.getElementById("studio-msg");

function updateLiveCakePreview() {
  // Update SVG colors
  const spongeOpt = spongeSelect.options[spongeSelect.selectedIndex];
  document.getElementById("svg-sponge-top").setAttribute("fill", spongeOpt.dataset.sponge);
  document.getElementById("svg-sponge-bottom").setAttribute("fill", spongeOpt.dataset.sponge);
  document.getElementById("svg-filling-layer").setAttribute("fill", spongeOpt.dataset.fill);

  const frostColor = frostingSelect.value;
  document.getElementById("svg-frosting-body").setAttribute("fill", frostColor);
  document.getElementById("svg-frosting-top").setAttribute("fill", frostColor);

  const dripColor = dripSelect.value;
  const dripPath = document.getElementById("svg-drip");
  if (dripColor === "none") {
    dripPath.style.display = "none";
  } else {
    dripPath.style.display = "block";
    dripPath.setAttribute("fill", dripColor);
  }

  // Update Badges & Inscription
  document.getElementById("preview-diet-text").textContent = dietSelect.value;
  document.getElementById("preview-weight-text").textContent = selectedWeightLabel;
  document.getElementById("preview-inscription").textContent = `"${msgInput.value || "Happy Birthday!"}"`;

  // Update Total Price
  const total = selectedWeightPrice + Number(spongeSelect.value);
  document.getElementById("studio-total-price").textContent = `₹${total}`;
  return total;
}

document.getElementById("weight-options").addEventListener("click", (e) => {
  if (!e.target.classList.contains("opt-pill")) return;
  document.querySelectorAll(".opt-pill").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");
  selectedWeightPrice = Number(e.target.dataset.price);
  selectedWeightLabel = e.target.dataset.label;
  updateLiveCakePreview();
});

[spongeSelect, frostingSelect, dripSelect, dietSelect].forEach(el => {
  el.addEventListener("change", updateLiveCakePreview);
});
msgInput.addEventListener("input", updateLiveCakePreview);

document.getElementById("add-studio-cake-btn").addEventListener("click", () => {
  const total = updateLiveCakePreview();
  const flavorName = spongeSelect.options[spongeSelect.selectedIndex].text.split("(")[0].trim();
  const frostName = frostingSelect.options[frostingSelect.selectedIndex].text;
  const dripName = dripSelect.options[dripSelect.selectedIndex].text;
  const weightShort = selectedWeightLabel.split("•")[0].trim();
  const msg = msgInput.value.trim() || "Happy Birthday!";

  cart.push({
    id: "cake_" + Date.now(),
    name: `Custom ${weightShort} ${flavorName} Cake (${frostName}, ${dripName}, ${dietSelect.value}) — Msg: "${msg}"`,
    price: total,
    qty: 1
  });
  saveAndRenderCart();
  document.getElementById("cart-drawer").classList.add("open");
});

// ==========================================
// 3. CONFECTIONERY SHELF, FILTERS & SEARCH
// ==========================================
function renderFilterPills() {
  const categories = ["All", "Cookies", "Chocolates", "Namkeen & Snacks", "Pastries & Cakes", "Drinks & Essentials"];
  const filterBar = document.getElementById("filter-bar");

  filterBar.innerHTML = categories.map(cat => {
    const count = cat === "All"
      ? products.length
      : products.filter(p => p.category === cat).length;
    return `
      <button class="filter-btn ${activeCategory === cat ? "active" : ""}" data-cat="${cat}">
        ${cat} <span>${count}</span>
      </button>
    `;
  }).join("");
}

function renderShelf() {
  renderFilterPills();
  const grid = document.getElementById("menu-grid");

  const filtered = products.filter(item => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No items match your search.</p>";
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${item.image}" alt="${item.name}" />
        <span class="cat-tag-pill">${item.category}</span>
        <span class="veg-square" title="100% Vegetarian"></span>
      </div>
      <div class="product-body">
        <div class="product-top-meta">
          <span class="pack-label">${item.weight}</span>
          <span class="stock-label ${item.inStock ? "" : "out"}">
            ${item.inStock ? "IN STOCK" : "SOLD OUT"}
          </span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="product-footer">
          <span class="price-tag">₹${item.price}</span>
          ${item.inStock
            ? `<button class="btn-primary" onclick="addProductToCart(${item.id})">+ Add to Box</button>`
            : `<span style="color:#c0392b; font-weight:700; font-size:0.85rem;">Unavailable</span>`
          }
        </div>
        ${isOwnerLoggedIn ? `
          <div class="owner-actions">
            <button class="btn-xs" onclick="openEditModal(${item.id})">✏️ Edit</button>
            <button class="btn-xs" onclick="toggleStock(${item.id})">${item.inStock ? "Mark Out" : "Restock"}</button>
            <button class="btn-xs" style="color:#c0392b;" onclick="deleteProduct(${item.id})">🗑️</button>
          </div>
        ` : ""}
      </div>
    </div>
  `).join("");
}

document.getElementById("filter-bar").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  renderShelf();
});

document.getElementById("shelf-search").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderShelf();
});

window.quickFilter = function(cat) {
  activeCategory = cat;
  renderShelf();
};

// ==========================================
// 4. OWNER LOGIN & LIVE PRODUCT EDITING
// ==========================================
const loginModal = document.getElementById("login-modal");
const ownerPanel = document.getElementById("owner-panel");
const editModal = document.getElementById("edit-modal");

document.getElementById("owner-btn").addEventListener("click", () => {
  if (isOwnerLoggedIn) {
    ownerPanel.classList.toggle("hidden");
  } else {
    loginModal.classList.remove("hidden");
    document.getElementById("owner-password-input").focus();
  }
});

document.getElementById("cancel-login").addEventListener("click", () => {
  loginModal.classList.add("hidden");
  document.getElementById("login-error").classList.add("hidden");
});

document.getElementById("submit-login").addEventListener("click", () => {
  const pass = document.getElementById("owner-password-input").value;
  if (pass === SHOP_INFO.ownerPassword) {
    isOwnerLoggedIn = true;
    loginModal.classList.add("hidden");
    ownerPanel.classList.remove("hidden");
    document.getElementById("owner-btn").textContent = "👑 Owner";
    document.getElementById("owner-password-input").value = "";
    document.getElementById("login-error").classList.add("hidden");
    renderShelf();
  } else {
    document.getElementById("login-error").classList.remove("hidden");
  }
});

document.getElementById("logout-btn").addEventListener("click", () => {
  isOwnerLoggedIn = false;
  ownerPanel.classList.add("hidden");
  document.getElementById("owner-btn").textContent = "🔒 Owner";
  renderShelf();
});

function saveProducts() {
  localStorage.setItem("velvet_products", JSON.stringify(products));
  renderShelf();
}

document.getElementById("add-item-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isOwnerLoggedIn) return;
  products.unshift({
    id: Date.now(),
    name: document.getElementById("item-name").value,
    category: document.getElementById("item-category").value,
    weight: document.getElementById("item-weight").value.toUpperCase(),
    price: Number(document.getElementById("item-price").value),
    image: document.getElementById("item-image").value,
    description: document.getElementById("item-desc").value,
    inStock: true
  });
  e.target.reset();
  saveProducts();
});

window.openEditModal = function(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;
  document.getElementById("edit-id").value = item.id;
  document.getElementById("edit-name").value = item.name;
  document.getElementById("edit-category").value = item.category;
  document.getElementById("edit-weight").value = item.weight;
  document.getElementById("edit-price").value = item.price;
  document.getElementById("edit-image").value = item.image;
  document.getElementById("edit-desc").value = item.description;
  editModal.classList.remove("hidden");
};

document.getElementById("cancel-edit").addEventListener("click", () => {
  editModal.classList.add("hidden");
});

document.getElementById("save-edit").addEventListener("click", () => {
  const id = Number(document.getElementById("edit-id").value);
  const item = products.find(p => p.id === id);
  if (!item) return;
  item.name = document.getElementById("edit-name").value;
  item.category = document.getElementById("edit-category").value;
  item.weight = document.getElementById("edit-weight").value.toUpperCase();
  item.price = Number(document.getElementById("edit-price").value);
  item.image = document.getElementById("edit-image").value;
  item.description = document.getElementById("edit-desc").value;
  editModal.classList.add("hidden");
  saveProducts();
});

window.toggleStock = function(id) {
  const item = products.find(p => p.id === id);
  if (item) item.inStock = !item.inStock;
  saveProducts();
};

window.deleteProduct = function(id) {
  if (confirm("Remove this item from your confectionery shelf?")) {
    products = products.filter(p => p.id !== id);
    saveProducts();
  }
};

document.getElementById("reset-demo-btn").addEventListener("click", () => {
  if (confirm("Restore the original default menu items?")) {
    products = [...DEFAULT_PRODUCTS];
    saveProducts();
  }
});

// ==========================================
// 5. CART & WHATSAPP CHECKOUT
// ==========================================
window.addProductToCart = function(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: item.id, name: `${item.name} (${item.weight})`, price: item.price, qty: 1 });
  saveAndRenderCart();
};

window.changeQty = function(id, delta) {
  const item = cart.find(c => String(c.id) === String(id));
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => String(c.id) !== String(id));
  saveAndRenderCart();
};

function saveAndRenderCart() {
  localStorage.setItem("velvet_cart", JSON.stringify(cart));
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalAmount = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  document.getElementById("cart-count").textContent = totalCount;
  document.getElementById("cart-total-price").textContent = `₹${totalAmount}`;

  const container = document.getElementById("cart-items");
  container.innerHTML = cart.length === 0
    ? "<p>Your order box is empty. Design a custom cake or add treats from the shelf!</p>"
    : cart.map(item => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div>₹${item.price} × ${item.qty}</div>
          </div>
          <div style="display:flex; gap:0.3rem;">
            <button class="icon-btn" onclick="changeQty('${item.id}', -1)">-</button>
            <button class="icon-btn" onclick="changeQty('${item.id}', 1)">+</button>
          </div>
        </div>
      `).join("");
}

document.getElementById("cart-btn").addEventListener("click", () => {
  document.getElementById("cart-drawer").classList.add("open");
});
document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-drawer").classList.remove("open");
});

document.getElementById("checkout-whatsapp").addEventListener("click", () => {
  if (cart.length === 0) return alert("Your order box is empty!");
  const name = document.getElementById("customer-name").value.trim();
  const orderType = document.getElementById("order-type").value;
  const address = document.getElementById("customer-address").value.trim();
  if (!name || !address) return alert("Please enter your name and address/landmark.");

  let msg = `*New Order — ${SHOP_INFO.shopName}*\n*Customer:* ${name}\n*Order Type:* ${orderType}\n*Address:* ${address}\n\n*Order Items:*\n`;
  let total = 0;
  cart.forEach(item => {
    msg += `• ${item.name} (x${item.qty}) — ₹${item.price * item.qty}\n`;
    total += item.price * item.qty;
  });
  msg += `\n*Total Payable: ₹${total}*`;

  window.open(`https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Initialize Everything
updateLiveCakePreview();
renderShelf();
saveAndRenderCart();
