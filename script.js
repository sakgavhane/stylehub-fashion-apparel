
const products = [
    {
        id: 1,
        name: "Women's Floral Dress",
        category: "Women",
        brand: "Zara",
        price: 1299,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Pink", "Black"]
    },
    {
        id: 2,
        name: "Men's Casual Shirt",
        category: "Men",
        brand: "H & M",
        price: 999,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Blue"]
    },
    {
        id: 3,
        name: "Kids Casual Outfit",
        category: "Kids",
        brand: "StyleHub",
        price: 799,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
        sizes: ["2Y", "4Y", "6Y", "8Y"],
        colors: ["Yellow", "Blue"]
    },
    {
        id: 4,
        name: "Women's Stylish Top",
        category: "Women",
        brand: "H&M",
        price: 699,
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500",
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Pink"]
    },
    {
        id: 5,
        name: "Men's Denim Jacket",
        category: "Men",
        brand: "Zara",
        price: 1799,
        image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500",
        sizes: ["M", "L", "XL"],
        colors: ["Blue", "Black"]
    },
    {
        id: 6,
        name: "Kids Summer Dress",
        category: "Kids",
        brand: "StyleHub",
        price: 899,
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=500",
        sizes: ["2Y", "4Y", "6Y", "8Y"],
        colors: ["Pink", "Yellow"]
    }
];

let cart = [];
let wishlist = [];
let selectedCategory = "All";


function displayProducts() {
    const productList = document.getElementById("productList");
    const search = document.getElementById("searchInput").value.toLowerCase();

    const size = document.getElementById("sizeFilter").value;
    const color = document.getElementById("colorFilter").value;
    const price = document.getElementById("priceFilter").value;
    const brand = document.getElementById("brandFilter").value;

    const filtered = products.filter(product => {
        const matchesCategory = selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch = product.name.toLowerCase().includes(search);

        const matchesSize = size === "All" ||
            product.sizes.includes(size);

        const matchesColor = color === "All" ||
            product.colors.includes(color);

        const matchesPrice = price === "All" ||
            product.price < Number(price);
            const matchesBrand = brand === "All" ||
    product.brand === brand;

        return matchesCategory && matchesSearch &&
    matchesSize && matchesColor && matchesPrice && matchesBrand;
    });

    productList.innerHTML = "";

    if (filtered.length === 0) {
        productList.innerHTML = "<p>No products found. Try different filters.</p>";
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <h3>₹${product.price}</h3>

            <label>Size:</label>
            <select id="size-${product.id}">
                ${product.sizes.map(size =>
                    `<option value="${size}">${size}</option>`
                ).join("")}
            </select>

            <label>Colour:</label>
            <select id="color-${product.id}">
                ${product.colors.map(color =>
                    `<option value="${color}">${color}</option>`
                ).join("")}
            </select>

            <br><br>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
            <button onclick="addToWishlist(${product.id})">♡ Wishlist</button>
        `;

        productList.appendChild(card);
    });
}

function resetFilters() {
    document.getElementById("searchInput").value = "";
    document.getElementById("sizeFilter").value = "All";
    document.getElementById("colorFilter").value = "All";
    document.getElementById("priceFilter").value = "All";
    document.getElementById("brandFilter").value = "All";
    selectedCategory = "All";
    displayProducts();
}


function filterCategory(category) {
    selectedCategory = category;
    displayProducts();
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const size = document.getElementById(`size-${id}`).value;
    const color = document.getElementById(`color-${id}`).value;

    const existing = cart.find(item =>
        item.id === id && item.size === size && item.color === color
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, size, color, quantity: 1 });
    }

    updateCart();
    alert("Product added to your cart!");
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p><strong>${item.name}</strong></p>
                <p>Size: ${item.size} | Colour: ${item.color}</p>
                <p>₹${item.price} × ${item.quantity}</p>
                <button onclick="changeQuantity(${index}, -1)">−</button>
                ${item.quantity}
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div><hr>
        `;
    });

    cartCount.textContent = count;
    cartTotal.textContent = total;
}

function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function addToWishlist(id) {
    const product = products.find(item => item.id === id);

    if (!wishlist.some(item => item.id === id)) {
        wishlist.push(product);
        alert(product.name + " added to wishlist!");
    } else {
        alert("This product is already in your wishlist.");
    }
}

// Checkout summary and coupon calculation
function updateCheckoutSummary() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const coupon = document.getElementById("couponCode").value
        .trim().toUpperCase();

    const discount = coupon === "STYLE10" ? subtotal * 0.10 : 0;
    const finalTotal = subtotal - discount;

    document.getElementById("checkoutSubtotal").textContent = subtotal;
    document.getElementById("checkoutDiscount").textContent = discount;
    document.getElementById("checkoutFinalTotal").textContent = finalTotal;
}

// Search products
document.getElementById("searchInput").addEventListener("input", displayProducts);
document.getElementById("sizeFilter").addEventListener("change", displayProducts);
document.getElementById("colorFilter").addEventListener("change", displayProducts);
document.getElementById("priceFilter").addEventListener("change", displayProducts);
document.getElementById("brandFilter").addEventListener("change", displayProducts);
document.getElementById("brandFilter").addEventListener("change", displayProducts);

// Cart button
document.getElementById("cartBtn").addEventListener("click", () => {
    document.getElementById("cartSection").scrollIntoView({
        behavior: "smooth"
    });
});

// Wishlist button
document.getElementById("wishlistBtn").addEventListener("click", () => {
    if (wishlist.length === 0) {
        alert("Your wishlist is empty.");
    } else {
        alert("Your Wishlist:\n" +
            wishlist.map(item => item.name).join("\n"));
    }
});

// Demo login
document.getElementById("loginBtn").addEventListener("click", () => {
    const email = prompt("Enter your email address:");
    if (email) {
        alert("Demo login successful for " + email);
    }
});

// Open checkout form
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const checkoutSection = document.getElementById("checkoutSection");

    checkoutSection.style.display = "block";
    document.getElementById("couponCode").value = "";

    updateCheckoutSummary();

    checkoutSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Update price when coupon changes
document.getElementById("couponCode").addEventListener("input", () => {
    updateCheckoutSummary();
});

// Place demo order
document.getElementById("checkoutForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const coupon = document.getElementById("couponCode").value
        .trim().toUpperCase();

    if (coupon !== "" && coupon !== "STYLE10") {
        alert("Invalid coupon code. Try STYLE10.");
        return;
    }

    updateCheckoutSummary();

    const customerName = document.getElementById("customerName").value;
    const paymentMethod = document.getElementById("paymentMethod").value;
    const finalTotal = document.getElementById("checkoutFinalTotal").textContent;

    alert(
        "Order placed successfully!\n\n" +
        "Thank you, " + customerName + "!\n" +
        "Payment Method: " + paymentMethod + "\n" +
        "Final Amount: ₹" + finalTotal + "\n\n" +
        "This is a demo order. No real payment was made."
    );

    cart = [];
    updateCart();

    document.getElementById("checkoutForm").reset();
    document.getElementById("checkoutSection").style.display = "none";

    document.getElementById("cartSection").scrollIntoView({
        behavior: "smooth"
    });
});

displayProducts();
updateCart();
