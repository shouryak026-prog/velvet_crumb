import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

// ==========================================
// 1. EDIT YOUR SHOP & OWNER DETAILS HERE
// ==========================================
const SHOP_INFO = {
  shopFirstWord: "Velvet",
  shopSecondWord: "Crumb",
  ownerName: "Aarav Sharma",                  // Your Name
  ownerGmail: "velvetcrumb.shop@gmail.com",   // Your Gmail
  whatsappNumber: "919876543210",             // Country code + number (no + or spaces)
  whatsappDisplay: "+91 98765 43210",         // How your number looks on the home page
  address: "Vaishali, Ghaziabad, UP",         // Your location
  hours: "Tue – Sun: 10:00 AM – 9:30 PM",
  tagline: "Crafted with single-origin couverture chocolate, organic dairy, and zero artificial preservatives."
};

// Paste your Firebase project config below
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_PROJECT.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// Populate Home Page with SHOP_INFO
document.title = `${SHOP_INFO.shopFirstWord} ${SHOP_INFO.shopSecondWord} | Artisanal Confectionery`;
document.getElementById("nav-shop-name").innerHTML = `${SHOP_INFO.shopFirstWord} <span>${SHOP_INFO.shopSecondWord}</span>`;
document.getElementById("footer-shop-name").innerHTML = `${SHOP_INFO.shopFirstWord} <span>${SHOP_INFO.shopSecondWord}</span>`;
document.getElementById("footer-tagline").textContent = SHOP_INFO.tagline;
document.getElementById("display-owner-name").textContent = SHOP_INFO.ownerName;
document.getElementById("display-address").textContent = `📍 ${SHOP_INFO.address}`;
document.getElementById("display-hours").textContent = SHOP_INFO.hours;

const waLink = document.getElementById("display-whatsapp");
waLink.textContent = SHOP_INFO.whatsappDisplay;
waLink.href = `https://wa.me/${SHOP_INFO.whatsappNumber}`;

const mailLink = document.getElementById("display-email");
mailLink.textContent = SHOP_INFO.ownerGmail;
mailLink.href = `mailto:${SHOP_INFO.ownerGmail}`;

// ==========================================
// 2. INITIALIZE FIREBASE
// ==========================================
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const menuCol = collection(db, "menu");

let menuItems = [];
let cart = JSON.parse(localStorage.getItem("velvet_cart")) || [];
let isOwnerLoggedIn = false;
let currentCategory = "All";

const menuGrid = document.getElementById("menu-grid");
const ownerPanel = document.getElementById("owner-panel");
const loginModal = document.getElementById("login-modal");
const editModal = document.getElementById("edit-modal");

// ==========================================
// 3. REAL-TIME MENU SYNC
// ==========================================
onSnapshot(menuCol, (snapshot) => {
  menuItems = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
  renderMenu();
});

function renderMenu() {
  menuGrid.innerHTML = "";
  const filtered = currentCategory === "All"
    ? menuItems
    : menuItems.filter(item => item.category === currentCategory);

  if (filtered.length === 0) {
    menuGrid.innerHTML = "<p>No items in this category yet. Log in as Owner to add creations!</p>";
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-body">
        <div class="card-meta">
          <span>${item.category}</span>
          <span>${item.tag}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="card-footer">
          <span class="price">₹${item.price}</span>
          ${item.available
            ? `<button class="btn-primary add-cart-btn" data-id="${item.id}">+ Add</button>`
            : `<span style="color:#b91c1c; font-weight:600;">Sold Out</span>`
          }
        </div>
        ${isOwnerLoggedIn ? `
          <div class="owner-item-actions">
            <button class="btn-secondary edit-item-btn" data-id="${item.id}">✏️ Edit</button>
            <button class="btn-warning toggle-avail-btn" data-id="${item.id}">
              ${item.available ? "Sold Out" : "In Stock"}
            </button>
            <button class="btn-danger delete-item-btn" data-id="${item.id}">🗑️</button>
          </div>
        ` : ""}
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

menuGrid.addEventListener("click", async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains("add-cart-btn")) {
    addToCart(id);
  } else if (e.target.classList.contains("edit-item-btn") && isOwnerLoggedIn) {
    openEditModal(id);
  } else if (e.target.classList.contains("toggle-avail-btn") && isOwnerLoggedIn) {
    const item = menuItems.find(i => i.id === id);
    await updateDoc(doc(db, "menu", id), { available: !item.available });
  } else if (e.target.classList.contains("delete-item-btn") && isOwnerLoggedIn) {
    if (confirm("Delete this item permanently?")) {
      await deleteDoc(doc(db, "menu", id));
    }
  }
});

document.getElementById("filter-bar").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");
  currentCategory = e.target.dataset.category;
  renderMenu();
});

// ==========================================
// 4. OWNER AUTHENTICATION & LIVE EDITING
// ==========================================
onAuthStateChanged(auth, (user) => {
  isOwnerLoggedIn = !!user;
  if (isOwnerLoggedIn) {
    ownerPanel.classList.remove("hidden");
    document.getElementById("owner-btn").textContent = "👑 Owner Mode";
  } else {
    ownerPanel.classList.add("hidden");
    document.getElementById("owner-btn").textContent = "🔒 Owner Login";
  }
  renderMenu();
});

document.getElementById("owner-btn").addEventListener("click", () => {
  if (isOwnerLoggedIn) {
    ownerPanel.classList.toggle("hidden");
  } else {
    loginModal.classList.remove("hidden");
  }
});

document.getElementById("cancel-login").addEventListener("click", () => {
  loginModal.classList.add("hidden");
  document.getElementById("login-error").classList.add("hidden");
});

document.getElementById("submit-login").addEventListener("click", async () => {
  const email = document.getElementById("owner-email-input").value.trim();
  const password = document.getElementById("owner-password-input").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    loginModal.classList.add("hidden");
    document.getElementById("login-error").classList.add("hidden");
    document.getElementById("owner-password-input").value = "";
  } catch (err) {
    document.getElementById("login-error").classList.remove("hidden");
  }
});

document.getElementById("logout-btn").addEventListener("click", () => signOut(auth));

document.getElementById("add-item-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isOwnerLoggedIn) return;

  await addDoc(menuCol, {
    name: document.getElementById("item-name").value,
    category: document.getElementById("item-category").value,
    price: Number(document.getElementById("item-price").value),
    tag: document.getElementById("item-tag").value,
    image: document.getElementById("item-image").value,
    description: document.getElementById("item-desc").value,
    available: true
  });
  e.target.reset();
});

function openEditModal(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  document.getElementById("edit-id").value = item.id;
  document.getElementById("edit-name").value = item.name;
  document.getElementById("edit-category").value = item.category;
  document.getElementById("edit-price").value = item.price;
  document.getElementById("edit-tag").value = item.tag;
  document.getElementById("edit-image").value = item.image;
  document.getElementById("edit-desc").value = item.description;
  editModal.classList.remove("hidden");
}

document.getElementById("cancel-edit").addEventListener("click", () => {
  editModal.classList.add("hidden");
});

document.getElementById("save-edit").addEventListener("click", async () => {
  if (!isOwnerLoggedIn) return;
  const id = document.getElementById("edit-id").value;
  await updateDoc(doc(db, "menu", id), {
    name: document.getElementById("edit-name").value,
    category: document.getElementById("edit-category").value,
    price: Number(document.getElementById("edit-price").value),
    tag: document.getElementById("edit-tag").value,
    image: document.getElementById("edit-image").value,
    description: document.getElementById("edit-desc").value
  });
  editModal.classList.add("hidden");
});

// ==========================================
// 5. CUSTOM CAKE BUILDER & SHOPPING CART
// ==========================================
const cakeSize = document.getElementById("cake-size");
const cakeFlavor = document.getElementById("cake-flavor");
const customPriceDisplay = document.getElementById("custom-price");

function updateCakePrice() {
  const total = Number(cakeSize.value) + Number(cakeFlavor.value);
  customPriceDisplay.textContent = `₹${total}`;
  return total;
}
cakeSize.addEventListener("change", updateCakePrice);
cakeFlavor.addEventListener("change", updateCakePrice);

document.getElementById("add-custom-cake").addEventListener("click", () => {
  const sizeText = cakeSize.options[cakeSize.selectedIndex].text.split("—")[0].trim();
  const flavorText = cakeFlavor.options[cakeFlavor.selectedIndex].text.split("(")[0].trim();
  const diet = document.getElementById("cake-diet").value;
  const msg = document.getElementById("cake-msg").value || "No message";
  const price = updateCakePrice();

  cart.push({
    id: "custom_" + Date.now(),
    name: `Custom Cake (${sizeText}, ${flavorText}, ${diet}) - "${msg}"`,
    price: price,
    qty: 1
  });
  saveAndRenderCart();
  document.getElementById("cart-drawer").classList.add("open");
});

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  saveAndRenderCart();
}

window.changeQty = function(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveAndRenderCart();
};

function saveAndRenderCart() {
  localStorage.setItem("velvet_cart", JSON.stringify(cart));
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalCost = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-total-price").textContent = `₹${totalCost}`;

  const container = document.getElementById("cart-items");
  container.innerHTML = cart.length === 0
    ? "<p>Your sweet box is empty.</p>"
    : cart.map(item => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div>₹${item.price} × ${item.qty}</div>
          </div>
          <div>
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
  if (cart.length === 0) return alert("Your cart is empty!");
  const name = document.getElementById("customer-name").value.trim();
  const address = document.getElementById("customer-address").value.trim();
  if (!name || !address) return alert("Please enter your name and delivery address.");

  let orderSummary = `*New Order - ${SHOP_INFO.shopFirstWord} ${SHOP_INFO.shopSecondWord}*\n*Customer:* ${name}\n*Address:* ${address}\n\n*Items:*\n`;
  let total = 0;
  cart.forEach(item => {
    orderSummary += `• ${item.name} (x${item.qty}) - ₹${item.price * item.qty}\n`;
    total += item.price * item.qty;
  });
  orderSummary += `\n*Total Payable: ₹${total}*`;

  window.open(`https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(orderSummary)}`, "_blank");
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});

saveAndRenderCart();
