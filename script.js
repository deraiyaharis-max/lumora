/* LUMORA SPLASH INTRO */
window.addEventListener("load", function () {
  const splash = document.getElementById("splash");

  if (splash) {
    setTimeout(function () {
      splash.classList.add("hide");
    }, 5200);
  }
});

/* PRODUCTS */
const products = [
  {
    id: 1,
    name: "Glow Serum",
    price: 799,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Hydra Cream",
    price: 999,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Rose Face Wash",
    price: 499,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Luxury Face Oil",
    price: 1199,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Daily Sunscreen",
    price: 699,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Soft Skin Mask",
    price: 599,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=600&q=80"
  }
];

/* STORAGE */
let cart = JSON.parse(localStorage.getItem("lumoraCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("lumoraWishlist")) || [];

/* DISPLAY PRODUCTS */
function displayProducts(containerId) {
  const container = document.getElementById(containerId);

  if (!container) return;

  container.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Bag
      </button>
      <button onclick="addToWishlist(${product.id})">
        ♡ Wishlist
      </button>
    </div>
  `).join("");
}

/* ADD TO CART */
function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveData();
  alert(product.name + " added to your bag!");
}

/* ADD TO WISHLIST */
function addToWishlist(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  if (!wishlist.some(item => item.id === id)) {
    wishlist.push(product);
    saveData();
    alert(product.name + " added to wishlist!");
  } else {
    alert("Already in your wishlist!");
  }
}

/* SAVE DATA */
function saveData() {
  localStorage.setItem("lumoraCart", JSON.stringify(cart));
  localStorage.setItem("lumoraWishlist", JSON.stringify(wishlist));
  updateCounts();
}

/* UPDATE COUNTS */
function updateCounts() {
  const cartCount = document.getElementById("cartCount");
  const wishCount = document.getElementById("wishCount");

  if (cartCount) {
    cartCount.textContent = cart.reduce(
      (total, item) => total + (item.quantity || 1), 0
    );
  }

  if (wishCount) {
    wishCount.textContent = wishlist.length;
  }
}

/* OPEN MODAL */
function openModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.style.display = "flex";
  }
}

/* CLOSE MODAL */
function closeModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.style.display = "none";
  }
}

/* CART */
function openCart() {
  const container = document.getElementById("cartItems");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your shopping bag is empty.</p>";
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>₹${item.price} × ${item.quantity || 1}</p>
        <button onclick="removeFromCart(${item.id})">
          Remove
        </button>
      </div>
    `).join("");
  }

  openModal("cartModal");
}

/* REMOVE FROM CART */
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveData();
  openCart();
}

/* WISHLIST */
function openWishlist() {
  const container = document.getElementById("wishlistItems");

  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = "<p>Your wishlist is empty.</p>";
  } else {
    container.innerHTML = wishlist.map(item => `
      <div class="wishlist-item">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeFromWishlist(${item.id})">
          Remove
        </button>
      </div>
    `).join("");
  }

  openModal("wishlistModal");
}

/* REMOVE FROM WISHLIST */
function removeFromWishlist(id) {
  wishlist = wishlist.filter(item => item.id !== id);
  saveData();
  openWishlist();
}

/* CONTACT FORM */
function sendMessage(event) {
  event.preventDefault();
  alert("Thank you! Your message has been received in this demo.");
  event.target.reset();
}

/* INITIALIZE */
document.addEventListener("DOMContentLoaded", function () {
  displayProducts("featuredProducts");
  displayProducts("productList");
  updateCounts();
});