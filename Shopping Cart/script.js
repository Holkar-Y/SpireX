const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 4,
        name: "Backpack",
        price: 1299,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 899,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400"
    },
    {
        id: 6,
        name: "Camera",
        price: 4999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    }
];

let cart = [];

// Get HTML elements
const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

// Display all products
function displayProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add product to cart
function addToCart(id) {
    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    }else {
        const product = products.find(item => item.id === id);

        cart.push({
            ...product,
            quantity: 1
        });
    }
    displayCart();
}

// Increase or decrease quantity
function updateQuantity(id, change) {
    const product = cart.find(item => item.id === id);

    if (product) {
        product.quantity += change;

        if (product.quantity <= 0) {
            removeFromCart(id);
        }else {
            displayCart();
        }
    }
}

// Remove product from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

// Display cart items and calculate total
function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty!</p>
        `;
    }
    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        totalItems += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price.toLocaleString("en-IN")} × ${item.quantity}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn"
                        onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    const shipping = subtotal === 0 ? 0 : subtotal >= 3000 ? 0 : 100;

    const total = subtotal + shipping;

    // Update cart information
    cartCount.textContent = totalItems;
    document.getElementById("subtotal").textContent =
        `₹${subtotal.toLocaleString("en-IN")}`;

    document.getElementById("shipping").textContent =
        `₹${shipping.toLocaleString("en-IN")}`;

    document.getElementById("total").textContent =
        `₹${total.toLocaleString("en-IN")}`;
}

displayProducts();
displayCart();