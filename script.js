// ===================================
// Product Data (Prices in SAR)
// ===================================
const products = [
  // Personal Computers
  {
    id: 1,
    name: "Dell XPS 15 Laptop",
    category: "personal-computers",
    price: 6499,
    image: "images/product-laptop1.jpg",
    specs: [
      "Intel Core i7 Processor",
      "16GB RAM",
      "512GB SSD",
      '15.6" 4K Display',
    ],
  },
  {
    id: 2,
    name: "Gaming Desktop PC",
    category: "personal-computers",
    price: 7999,
    image: "images/product-desktop1.jpg",
    specs: [
      "AMD Ryzen 9 Processor",
      "32GB RAM",
      "1TB NVMe SSD",
      "NVIDIA RTX 4070 GPU",
    ],
  },
  // Smart Phones
  {
    id: 3,
    name: "iPhone 15 Pro",
    category: "smart-phones",
    price: 4799,
    image: "images/product-phone1.jpg",
    specs: [
      "A17 Pro Chip",
      "256GB Storage",
      "Pro Camera System",
      '6.1" Super Retina Display',
    ],
  },
  {
    id: 4,
    name: "Samsung Galaxy S24",
    category: "smart-phones",
    price: 3899,
    image: "images/product-phone2.jpg",
    specs: [
      "Snapdragon 8 Gen 3",
      "256GB Storage",
      "50MP Camera",
      '6.2" AMOLED Display',
    ],
  },
  // Hardware Accessories
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    category: "hardware-accessories",
    price: 449,
    image: "images/product-keyboard.jpg",
    specs: [
      "RGB Backlit Keys",
      "Cherry MX Switches",
      "Programmable Macros",
      "USB-C Connection",
    ],
  },
  {
    id: 6,
    name: "Wireless Gaming Mouse",
    category: "hardware-accessories",
    price: 299,
    image: "images/product-mouse.jpg",
    specs: [
      "25,000 DPI Sensor",
      "Wireless 2.4GHz",
      "Rechargeable Battery",
      "Customizable Buttons",
    ],
  },
  // Application Software
  {
    id: 7,
    name: "Microsoft Office 365",
    category: "application-software",
    price: 299,
    image: "images/product-office.jpg",
    specs: [
      "Word, Excel, PowerPoint",
      "1TB OneDrive Storage",
      "Premium Templates",
      "Annual Subscription",
    ],
  },
  {
    id: 8,
    name: "Adobe Creative Cloud",
    category: "application-software",
    price: 1299,
    image: "images/product-adobe.jpg",
    specs: [
      "Photoshop, Illustrator, Premiere",
      "100GB Cloud Storage",
      "All Creative Apps",
      "Annual Subscription",
    ],
  },
  // System Software
  {
    id: 9,
    name: "Windows 11 Pro",
    category: "system-software",
    price: 899,
    image: "images/product-windows.jpg",
    specs: [
      "Latest Windows OS",
      "Enhanced Security",
      "BitLocker Encryption",
      "Lifetime License",
    ],
  },
  {
    id: 10,
    name: "Norton 360 Antivirus",
    category: "system-software",
    price: 149,
    image: "images/Norton-Antivirus.jpg",
    specs: [
      "Real-time Protection",
      "VPN Included",
      "Password Manager",
      "Annual Subscription",
    ],
  },
];

// ===================================
// Shopping Cart Management
// ===================================
let cart = [];

// Load cart from localStorage on page load
function loadCart() {
  const savedCart = localStorage.getItem("techmart-cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  updateCartCount();
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("techmart-cart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart count badge in navigation
function updateCartCount() {
  const cartCountElements = document.querySelectorAll("#cart-count");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountElements.forEach((element) => {
    element.textContent = totalItems;
  });
}

// Add product to cart
function addToCart(productId, quantity) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
    });
  }

  saveCart();
  showToast(`${product.name} has been added to your cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
  showToast("Item removed from cart");
}

// Update item quantity in cart
function updateQuantity(productId, newQuantity) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = newQuantity;
      saveCart();
      renderCart();
    }
  }
}

// ===================================
// Toast Notification
// ===================================
function showToast(message) {
  const toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
}

// ===================================
// Contact Form Validation
// ===================================
function initContactForm() {
  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    document
      .querySelectorAll(".error-message")
      .forEach((el) => (el.textContent = ""));

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    if (name === "") {
      document.getElementById("name-error").textContent = "Name is required";
      isValid = false;
    }

    const email = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      document.getElementById("email-error").textContent = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      document.getElementById("email-error").textContent =
        "Please enter a valid email address";
      isValid = false;
    }

    const message = document.getElementById("message").value.trim();
    if (message === "") {
      document.getElementById("message-error").textContent =
        "Message is required";
      isValid = false;
    }

    if (isValid) {
      showToast("Thank you! Your message has been sent successfully.");
      contactForm.reset();
    }
  });
}

// ===================================
// Products Page Functions
// ===================================
function renderProducts(filterCategory = "all") {
  const productsGrid = document.getElementById("products-grid");
  if (!productsGrid) return;

  const filteredProducts =
    filterCategory === "all"
      ? products
      : products.filter((p) => p.category === filterCategory);

  const subtitle = document.getElementById("category-subtitle");
  if (subtitle) {
    if (filterCategory === "all") {
      subtitle.textContent = "Explore our complete product catalog";
    } else {
      const categoryName = filterCategory
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
      subtitle.textContent = `Showing products in ${categoryName}`;
    }
  }

  productsGrid.innerHTML = "";

  filteredProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    const specsHTML = product.specs.map((spec) => `<li>${spec}</li>`).join("");

    productCard.innerHTML = `
            <img src="${product.image}" alt="${
      product.name
    }" class="product-image">
            <h3>${product.name}</h3>
            <div class="product-price">${product.price.toFixed(2)} ر.س</div>
            <div class="specs-section">
                <h4>Specifications:</h4>
                <ul class="product-specs">
                    ${specsHTML}
                </ul>
            </div>
            <div class="product-actions">
                <div class="quantity-selector">
                    <label for="qty-${product.id}">Qty:</label>
                    <input type="number" id="qty-${
                      product.id
                    }" min="1" value="1">
                </div>
                <button class="btn btn-primary" onclick="addToCartFromPage(${
                  product.id
                })">
                    Add to Cart
                </button>
            </div>
        `;

    productsGrid.appendChild(productCard);
  });

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML =
      '<p style="text-align: center; color: #7f8c8d; padding: 2rem;">No products found in this category.</p>';
  }
}

function addToCartFromPage(productId) {
  const quantityInput = document.getElementById(`qty-${productId}`);
  const quantity = Number.parseInt(quantityInput.value) || 1;
  addToCart(productId, quantity);
}

function initProductsPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const categoryFilter = urlParams.get("category") || "all";

  const categorySelect = document.getElementById("category-filter");
  if (categorySelect) {
    categorySelect.value = categoryFilter;

    categorySelect.addEventListener("change", function () {
      const newCategory = this.value;
      if (newCategory === "all") {
        window.history.pushState({}, "", "products.html");
      } else {
        window.history.pushState(
          {},
          "",
          `products.html?category=${newCategory}`
        );
      }
      renderProducts(newCategory);
    });
  }

  renderProducts(categoryFilter);
}

// ===================================
// Cart Page Functions
// ===================================
function renderCart() {
  const cartContent = document.getElementById("cart-content");
  const cartSummary = document.getElementById("cart-summary");

  if (!cartContent) return;

  if (cart.length === 0) {
    cartContent.innerHTML = `
            <div class="cart-empty">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="products.html" class="btn btn-primary">Browse Products</a>
            </div>
        `;
    if (cartSummary) {
      cartSummary.style.display = "none";
    }
    return;
  }

  if (cartSummary) {
    cartSummary.style.display = "block";
  }

  const cartItemsHTML = cart
    .map((item) => {
      const subtotal = item.price * item.quantity;
      return `
            <div class="cart-item">
                <img src="${item.image}" alt="${
        item.name
      }" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>Unit Price: ${item.price.toFixed(2)} ر.س</p>
                    <p class="cart-item-price">Subtotal: ${subtotal.toFixed(
                      2
                    )} ر.س</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button onclick="updateQuantity(${item.id}, ${
        item.quantity - 1
      })">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, ${
        item.quantity + 1
      })">+</button>
                    </div>
                    <button class="btn btn-danger" onclick="removeFromCart(${
                      item.id
                    })">Remove</button>
                </div>
            </div>
        `;
    })
    .join("");

  cartContent.innerHTML = `<div class="cart-items">${cartItemsHTML}</div>`;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  document.getElementById("cart-subtotal").textContent = `${subtotal.toFixed(
    2
  )} ر.س`;
  document.getElementById("cart-tax").textContent = `${tax.toFixed(2)} ر.س`;
  document.getElementById("cart-total").textContent = `${total.toFixed(2)} ر.س`;
}

function checkout() {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  showToast("Thank you for your order! (Demo only)");

  setTimeout(() => {
    cart = [];
    saveCart();
    renderCart();
  }, 2000);
}

// ===================================
// Page Initialization
// ===================================
document.addEventListener("DOMContentLoaded", () => {
  loadCart();

  const currentPage = window.location.pathname.split("/").pop();

  if (currentPage === "index.html" || currentPage === "") {
    initContactForm();
  } else if (currentPage === "products.html") {
    initProductsPage();
  } else if (currentPage === "cart.html") {
    renderCart();
  }
});
