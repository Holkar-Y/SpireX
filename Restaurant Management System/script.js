const defaultMenu = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Main Course",
        price: 249,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
    },
    {
        id: 2,
        name: "Paneer Tikka",
        category: "Starters",
        price: 189,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500"
    },
    {
        id: 3,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 149,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 4,
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 79,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    },
    {
        id: 5,
        name: "Pasta Alfredo",
        category: "Main Course",
        price: 219,
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500"
    },
    {
        id: 6,
        name: "French Fries",
        category: "Starters",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    }
];

let menu = JSON.parse(localStorage.getItem("menu")) || defaultMenu;
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let cart = [];
let selectedCategory = "All";
let editingId = null;

function saveData() {
    localStorage.setItem("menu", JSON.stringify(menu));
    localStorage.setItem("orders", JSON.stringify(orders));
}
function formatPrice(price) {
    return "₹" + price.toFixed(2);
}

function displayMenu() {
    const foodGrid = document.getElementById("foodGrid");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filteredMenu = menu.filter(item => {
        return (
            (selectedCategory === "All" || item.category === selectedCategory) &&
            item.name.toLowerCase().includes(search)
        );
    });

    if (filteredMenu.length === 0) {
        foodGrid.innerHTML = '<p class="no-results">No dishes found!</p>';
        return;
    }

    foodGrid.innerHTML = filteredMenu.map(item => `
        <div class="food-card">
            <img src="${item.image}" alt="${item.name}"
                onerror="this.src='https://placehold.co/400x250/f8f6ef/354b35?text=Food'">

            <div class="food-info">
                <small>${item.category}</small>
                <h3>${item.name}</h3>

                <div class="food-bottom">
                    <strong>${formatPrice(item.price)}</strong>

                    <div class="food-actions">
                        <button class="edit-food"
                            onclick="editDish(${item.id})">Edit</button>

                        <button class="delete-food"
                            onclick="deleteDish(${item.id})">✕</button>

                        <button class="add-food"
                            onclick="addToCart(${item.id})">+</button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

document.getElementById("addDishBtn").addEventListener("click", () => {
    editingId = null;
    document.getElementById("dishForm").reset();
    document.getElementById("modalTitle").textContent = "Add New Dish";
    document.getElementById("dishModal").classList.add("show");
});

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("dishModal").classList.remove("show");
});

document.getElementById("dishForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const dish = {
        id: editingId || Date.now(),
        name: document.getElementById("dishName").value.trim(),
        image: document.getElementById("dishImage").value.trim(),
        category: document.getElementById("dishCategory").value,
        price: Number(document.getElementById("dishPrice").value)
    };
    if (editingId) {
        menu = menu.map(item =>
            item.id === editingId ? dish : item
        );
        cart = cart.map(item =>
            item.id === editingId
                ? { ...dish, quantity: item.quantity }
                : item
        );
    } else {
        menu.push(dish);
    }
    saveData();
    displayMenu();
    displayCart();

    document.getElementById("dishModal").classList.remove("show");
    this.reset();
});

function editDish(id) {
    const dish = menu.find(item => item.id === id);
    editingId = id;
    document.getElementById("dishName").value = dish.name;
    document.getElementById("dishImage").value = dish.image;
    document.getElementById("dishCategory").value = dish.category;
    document.getElementById("dishPrice").value = dish.price;
    document.getElementById("modalTitle").textContent = "Edit Dish";
    document.getElementById("dishModal").classList.add("show");
}

function deleteDish(id) {
    if (!confirm("Are you sure you want to delete this dish?")) return;

    menu = menu.filter(item => item.id !== id);
    cart = cart.filter(item => item.id !== id);

    saveData();
    displayMenu();
    displayCart();
}
document.getElementById("searchInput").addEventListener("input", displayMenu);

document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category.active").classList.remove("active");

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        displayMenu();
    });
});

function addToCart(id) {
    const dish = menu.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...dish, quantity: 1 });
    }
    displayCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);
    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Your cart is empty 🍽️</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <small>${formatPrice(item.price * item.quantity)}</small>
                </div>

                <div class="quantity">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join("");
    }
    calculateBill();
}

function calculateBill() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );
    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    document.getElementById("subtotal").textContent = formatPrice(subtotal);
    document.getElementById("tax").textContent = formatPrice(tax);
    document.getElementById("total").textContent = formatPrice(total);
    return { subtotal, tax, total };
}

document.getElementById("placeOrderBtn").addEventListener("click", () => {
    const customer = document.getElementById("customerName").value.trim();
    if (customer === "") {
        alert("Please enter customer name!");
        return;
    }
    if (cart.length === 0) {
        alert("Please add items to your cart!");
        return;
    }
    const bill = calculateBill();
    const order = {
        id: Date.now(),
        customer: customer,
        items: [...cart],
        total: bill.total,
        date: new Date().toLocaleString()
    };
    orders.unshift(order);
    saveData();
    alert(`Order placed successfully!\nTotal Bill: ${formatPrice(bill.total)}`);

    cart = [];
    document.getElementById("customerName").value = "";
    displayCart();
    displayOrders();
});

function displayOrders() {
    const ordersList = document.getElementById("ordersList");
    if (orders.length === 0) {
        ordersList.innerHTML = '<p class="no-results">No orders placed yet!</p>';
        return;
    }
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div>
                <h3>Order #${String(order.id).slice(-6)}</h3>
                <p>Customer: ${order.customer}</p>
                <p>${order.date}</p>
                <p>
                    ${order.items.map(item =>
                        `${item.name} × ${item.quantity}`
                    ).join(", ")}
                </p>
                <strong>${formatPrice(order.total)}</strong>
            </div>

            <button onclick="deleteOrder(${order.id})">
                Delete Order
            </button>
        </div>
    `).join("");
}

function deleteOrder(id) {
    if (!confirm("Delete this order?")) return;
    orders = orders.filter(order => order.id !== id);
    saveData();
    displayOrders();
}

document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".nav-link.active").classList.remove("active");
        button.classList.add("active");

        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });
        document.getElementById(button.dataset.page).classList.add("active");

        if (button.dataset.page === "ordersPage") {
            displayOrders();
        }
    });
});
displayMenu();
displayCart();
displayOrders();