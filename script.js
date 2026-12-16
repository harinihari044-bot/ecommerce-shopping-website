
const products = [
    {
        id: 1,
        name: "Smart Watch",
        price: 1500,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 2,
        name: "Headphones",
        price: 999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 3,
        name: "Women's Bag",
        price: 1200,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
    },
    {
        id: 4,
        name: "Sneakers",
        price: 2000,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 500,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400"
    },
    {
        id: 6,
        name: "Camera",
        price: 5000,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display products
function displayProducts(items) {

    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {

        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add product to cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    cart.push(product);

    saveCart();

    alert(product.name + " added to cart!");
}

// Save cart
function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Display cart
function displayCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button class="remove-btn"
                    onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("total").textContent = total;

    document.getElementById("cart-count").textContent = cart.length;
}

// Remove item
function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
}

// Search and category filter
function filterProducts() {

    const search = document.getElementById("search")
        .value.toLowerCase();

    const category = document.getElementById("category").value;

    const filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with ShopEasy!");

    cart = [];

    saveCart();
}

// Search listeners
document.getElementById("search")
    .addEventListener("input", filterProducts);

document.getElementById("category")
    .addEventListener("change", filterProducts);

// Load website
displayProducts(products);
displayCart();
