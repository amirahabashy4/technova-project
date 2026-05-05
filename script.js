let CART_KEY = 'cart';
let THEME_KEY = 'theme';

let products = {
    1: {
        name: "Laptop HP Pro Book X360 11 G5",
        price: "$900",
        img: "lab1.jpeg",
        desc: "Intel Core i7, 16GB RAM, 512GB SSD"
    },
    2: {
        name: "Laptop Hp EliteBook 840",
        price: "$1200",
        img: "lab2.jpeg",
        desc: `Brand: HP  
Model: EliteBook 840  
Processor: Intel Core i5 / i7 
RAM: 8GB / 16GB / 32GB DDR4 أو DDR5  
Storage: 256GB - 1TB SSD NVMe  
Graphics: Intel UHD / Intel Iris Xe Graphics  
Display: 14-inch Full HD (1920x1200) IPS Anti-glare  
Battery: Long Life Battery 
Operating System: Windows 11 Pro  
Build: Aluminum lightweight business design  
Ports: USB-C, Thunderbolt, USB-A, HDMI, Smart Card Reader  
Use: Business, programming, office work, multitasking`
    },
    3: {
        name: "iPhone 16",
        price: "$650",
        img: "phone1.jpeg",
        desc: `Brand: Apple  
Model: iPhone 16  
Operating System: iOS 18  
Processor: Apple A18 chip  
CPU: 6-core (2 performance + 4 efficiency)  
GPU: 5-core  
Neural Engine: 16-core  
Storage: 128GB / 256GB / 512GB  
Display: 6.1-inch Super Retina XDR OLED  
Resolution: 2556 × 1179 pixels  
Brightness: up to 2000 nits (outdoor peak)`
    },
    4: {
        name: "Headphone Redmi",
        price: "$120",
        img: "head1.jpeg",
        desc: "Noise cancelling headphones"
    },
    5: {
        name: "HP ProBook 640 G3",
        price: "$800",
        img: "lab3.jpeg",
        desc: "Intel i5, SSD storage, business laptop"
    },
    6: {
        name: "Smart Watch HUAWEI",
        price: "$250",
        img: "watch1.jpeg",
        desc: "Fitness tracking smartwatch"
    },
    7: {
        name: "Sony WH-CH720N",
        price: "$220",
        img: "head2.jpeg",
        desc: "Wireless noise cancelling headphones"
    },
    8: {
        name: "Power Bank",
        price: "$30",
        img: "power.jpeg",
        desc: "Fast charging power bank"
    },
    9: {
        name: "HP ZBook Studio",
        price: "$1500",
        img: "lab4.jpeg",
        desc: `Brand: HP  
Model: ZBook Studio 16  
Processor: Intel Core i7 
RAM: 16GB / 32GB / 64GB DDR5  
Storage: 512GB - 2TB SSD NVMe  
Graphics: NVIDIA RTX 3060 / 4070   
Display: 16-inch 4K OLED or WQUXGA  
Battery: 86Wh Long Life Battery  
Ports: Thunderbolt 4, USB-C, USB-A, SD Card Reader  
OS: Windows 11 Pro  
Use: Workstation for design, programming, 3D, CAD, and heavy task`
    },
    10: {
        name: "Oppo Reno 7",
        price: "$750",
        img: "phone3.jpeg",
        desc: `Brand Name: Oppo  
Model Name: Oppo Reno 7  
Operating System: Android 11.0  
Cellular Technology: 5G  
Memory: 256 GB  
Screen Size: 6.43 inches  
Display: AMOLED  
Main Camera: 64 MP + 8 MP + 32 MP  
Battery: 4500 mAh  
CPU: Octa-core`
    },
    11: {
        name: "Laptop Stand",
        price: "$45",
        img: "stand 2.jpeg",
        desc: "Adjustable laptop stand"
    },
    12: {
        name: "Xiaomi Redmi Note 14 Pro",
        price: "$750",
        img: "phone 2.jpeg",
        desc: `Brand: Xiaomi  
Model: Redmi Note 14 Pro  
Operating System: Android 14 (HyperOS)  
Processor: MediaTek Dimensity 7300 Ultra (4nm)  
CPU: Octa-core (up to 2.5GHz)  
GPU: Mali-G615 MC2  
Storage: 128GB / 256GB / 512GB  
RAM: 8GB / 12GB  
Expandable Storage: up to 1TB (microSD support varies)  
Display: 6.67-inch AMOLED CrystalRes`
    },
    13: {
        name: "Mechanical Keyboard",
        price: "$120",
        img: "keyboard.jpeg",
        desc: "RGB mechanical keyboard"
    },
    14: {
        name: "Monitor Light Bar",
        price: "$50",
        img: "stand.jpeg",
        desc: "Eye care monitor lighting"
    },
    15: {
        name: "Logitech MX Master Mouse",
        price: "$99",
        img: "mouse.jpeg",
        desc: "Premium wireless mouse"
    },
    16: {
        name: "SHARAV M1 Smart Watch",
        price: "$330",
        img: "watch2.jpeg",
        desc: "SHARAV M1 Smart Watch for Men - Advanced smart watch with Bluetooth"
    }
};

function changeTheme() {
    let body = document.body;
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        body.classList.add('light-mode');
        localStorage.setItem(THEME_KEY, 'light');
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark');
        localStorage.setItem(THEME_KEY, 'dark');
    }
    updateThemeIcon();
}

function updateThemeIcon() {
    let modeBtn = document.getElementById("mode");
    let body = document.body;
    if (modeBtn) {
        if (body.classList.contains('dark')) {
            modeBtn.innerHTML = "☀️";
        } else {
            modeBtn.innerHTML = "🌙";
        }
    }
}

function initTheme() {
    let savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    let body = document.body;

    if (savedTheme === 'dark') {
        body.classList.add('dark');
        body.classList.remove('light-mode');
    } else {
        body.classList.remove('dark');
        body.classList.add('light-mode');
    }
    updateThemeIcon();
}
function filterProducts(category) {
    let cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        if (category === "all") {
            card.style.display = "block";
        } else {
            if (card.classList.contains(category)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        }
    });
}

function openProduct(id) {
    localStorage.setItem("productId", id);
    window.location.href = "product-details.html";
}

function goBack() {
    window.history.back();
}

function loadCart() {
    let cartData = localStorage.getItem(CART_KEY);
    let cart = cartData ? JSON.parse(cartData) : [];

    cart = cart.map(item => ({
        ...item,
        id: Number(item.id),
        quantity: item.quantity || 1
    }));
    return cart;
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getPriceValue(price) {
    if (typeof price === 'string') {
        return parseFloat(price.replace('$', '')) || 0;
    }
    return typeof price === 'number' ? price : 0;
}

function updateQuantity(productId, change) {
    let cart = loadCart();
    let itemIndex = cart.findIndex(item => Number(item.id) === Number(productId));
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        saveCart(cart);
        renderCart();
    }
}

function removeItem(productId) {
    let cart = loadCart().filter(item => item.id !== productId);
    saveCart(cart);
    renderCart();
}

function calculateTotals(cart) {
    let subtotal = cart.reduce((sum, item) => {
        return sum + (getPriceValue(item.price) * item.quantity);
    }, 0);

    let hasOrderedBefore = localStorage.getItem("hasOrderedBefore");

    let shipping;
    if (!hasOrderedBefore) {
        shipping = 0;
    } else {
        shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 10) : 0;
    }

    let total = subtotal + shipping;
    return { subtotal, shipping, total };
}

function renderCart() {
    let cartContent = document.getElementById('cart-content');
    if (!cartContent) return;

    let cart = loadCart();

    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <a href="products.html" class="btn">Continue Shopping</a>
            </div>
        `;
        return;
    }

    let { subtotal, shipping, total } = calculateTotals(cart);

    let cartHTML = `
        <div class="cart-header">
            <h1>Shopping Cart</h1>
            <p>You have ${cart.length} item${cart.length !== 1 ? 's' : ''} in your cart</p>
        </div>
        <div class="cart-table">
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
    `;

    cart.forEach(function (item) {
        let priceValue = getPriceValue(item.price);
        let itemSubtotal = priceValue * item.quantity;

        cartHTML += `
            <tr>
                <td data-label="Product">
                    <div class="product-info">
                        <img src="${item.img}" alt="${item.name}" class="product-img" style="width:50px;">
                        <div class="product-details">
                            <h4>${item.name}</h4>
                        </div>
                    </div>
                </td>
                <td data-label="Price">
                    <span class="price">${item.price}</span>
                </td>
                <td data-label="Quantity">
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <p class="qty-input"  style="width:40px; display: flex; justify-content: center; align-items: center;">${item.quantity}</p>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </td>
                <td data-label="Subtotal">
                    <strong>$${itemSubtotal.toFixed(2)}</strong>
                </td>
                <td data-label="Action">
                    <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
                </td>
            </tr>
        `;
    });

    cartHTML += `
                </tbody>
            </table>
        </div>
        <div class="cart-summary">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <a href="checkout.html" class="btn checkout-btn">Proceed to Checkout</a>
        </div>
        <a href="products.html" class="continue-shopping">← Continue Shopping</a>
    `;

    cartContent.innerHTML = cartHTML;
}

function loadProfile() {
    let user = JSON.parse(localStorage.getItem("user")) || {
        name: "ali mohamed",
        email: "alimoh@example.com",
        phone: "+201234567890",
        address: "123 Main St",
        city: "Cairo"
    };

    if (document.getElementById("name")) document.getElementById("name").value = user.name;
    if (document.getElementById("email")) document.getElementById("email").value = user.email;
    if (document.getElementById("phone")) document.getElementById("phone").value = user.phone;
    if (document.getElementById("address")) document.getElementById("address").value = user.address;
    if (document.getElementById("city")) document.getElementById("city").value = user.city;

    if (document.getElementById("showName")) document.getElementById("showName").innerText = user.name;
    if (document.getElementById("showEmail")) document.getElementById("showEmail").innerText = user.email;
    if (document.getElementById("showPhone")) document.getElementById("showPhone").innerText = user.phone;
    let ordersContainer = document.getElementById("orders");
    if (ordersContainer) {
        let orders = JSON.parse(localStorage.getItem("userOrders")) || [];
        if (orders.length === 0) {
            ordersContainer.innerHTML = "<p>No previous orders found 😢</p>";
        } else {
            let html = "";
            orders.forEach((order, index) => {
                html += `<p><strong>Order #${index + 1}</strong> - Date: ${order.date} - Total: $${order.total.toFixed(2)}</p>`;
            });
            ordersContainer.innerHTML = html;
        }
    }
}
function saveProfile() {
    let user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value
    };

    localStorage.setItem("user", JSON.stringify(user));
    loadProfile();
    alert("Saved ✅");
}

function logout() {
    localStorage.removeItem("user");
    alert("Logged out 👋");
    window.location.href = "login.html";
}
function placeOrder() {
    let cart = loadCart();
    if (cart.length === 0) {
        alert("your cart is empty !");
        return;
    }
    let orders = JSON.parse(localStorage.getItem("userOrders")) || [];
    let newOrder = {
        date: new Date().toLocaleDateString(),
        items: cart,
        total: calculateTotals(cart).total
    };
    orders.push(newOrder);

    localStorage.setItem("userOrders", JSON.stringify(orders));

    localStorage.setItem("hasOrderedBefore", "true");
    alert("Order Done Successfully! ✅");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}
function loadCheckout() {
    let container = document.getElementById("orderproduct");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "<p>No products yet 😢</p>";
        if (document.getElementById("Summary")) document.getElementById("Summary").style.display = "none";
        return;
    }

    let subtotal = 0;
    container.innerHTML = "";

    cart.forEach(item => {
        subtotal += Number(String(item.price).replace('$', '')) * item.quantity;
        container.innerHTML += `<p>${item.name} × ${item.quantity} - $${item.price}</p>`;
    });

    if (document.getElementById("Subtotal")) {
        document.getElementById("Subtotal").innerText = "$" + subtotal;
    }
    let hasOrderedBefore = localStorage.getItem("hasOrderedBefore");
    let shippingCost = !hasOrderedBefore ? 0 : 10;

    if (document.getElementById("ShippingPrice")) {
        document.getElementById("ShippingPrice").innerText = "$" + shippingCost;
    }

    if (document.getElementById("total")) {
        document.getElementById("total").innerText = "$" + (subtotal + shippingCost);
    }

    if (document.getElementById("Summary")) {
        document.getElementById("Summary").style.display = "block";
    }
    document.querySelectorAll("input[name='shipping']").forEach(radio => {
        radio.onchange = function () {
            document.getElementById("ShippingPrice").innerText = "$" + this.value;
            let total = subtotal + Number(this.value);
            document.getElementById("total").innerText = "$" + total;
        };
    });

    document.querySelectorAll("input[name='payment']").forEach(radio => {
        radio.onchange = function () {
            if (this.value === "card") {
                document.getElementById("carddetails").style.display = "block";
            } else {
                document.getElementById("carddetails").style.display = "none";
            }
        };
    });
}

document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    renderCart();

    let modeBtn = document.getElementById("mode");
    if (modeBtn) {
        modeBtn.onclick = changeTheme;
    }

    let id = localStorage.getItem("productId");
    if (id && document.getElementById("name")) {
        document.getElementById("name").innerText = products[id].name;
        if (document.getElementById("price")) document.getElementById("price").innerText = products[id].price;
        if (document.getElementById("img")) document.getElementById("img").src = products[id].img;
        if (document.getElementById("desc")) document.getElementById("desc").innerText = products[id].desc;

        let btn = document.getElementById("add-to-cart-details");
        if (btn) {
            btn.onclick = function () {
                let cart = loadCart();

                let existing = cart.find(item => Number(item.id) === Number(id));

                if (existing) {
                    existing.quantity += 1;
                } else {
                    cart.push({
                        id: Number(id),
                        name: products[id].name,
                        price: products[id].price,
                        img: products[id].img,
                        quantity: 1
                    });
                }

                saveCart(cart);

                localStorage.setItem("cart", JSON.stringify(cart));
                alert("Product added to cart!");
            };
        }
    }

    if (document.getElementById("orderproduct")) {
        loadCheckout();
    }

    if (document.getElementById("name") && document.getElementById("showName")) {
        loadProfile();
    }

    let hamburger = document.getElementById('hamburger');
    let navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
    document.querySelectorAll(".faq-question").forEach(q => {
        q.addEventListener("click", () => {
            q.parentElement.classList.toggle("active");
        });
    });
});
document.addEventListener('DOMContentLoaded', function () {
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-mode");
    }

    let modeBtn = document.getElementById("mode");
    if (modeBtn) {
        modeBtn.onclick = function () {
            let body = document.body;
            body.classList.toggle("light-mode");

            if (body.classList.contains("light-mode")) {
                localStorage.setItem("theme", "light");
            } else {
                localStorage.setItem("theme", "dark");
            }
        };
    }
});
document.addEventListener('DOMContentLoaded', function () {
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    let modeBtn = document.getElementById("mode");
    if (modeBtn) {
        modeBtn.onclick = function () {
            let body = document.body;
            body.classList.toggle("light-mode");

            if (body.classList.contains("light-mode")) {
                localStorage.setItem("theme", "light");
            } else {
                localStorage.setItem("theme", "dark");
            }
        };
    }
    let loginForm = document.querySelector('.form-log');
    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            let emailInput = document.getElementById('email').value;
            let passwordInput = document.getElementById('pass').value;

            if (emailInput.toLowerCase().endsWith("@test.com")) {
                alert("Error: Emails from @test.com are not allowed.");
                event.preventDefault();
                return;
            }

            if (passwordInput === "1234567") {
                alert("Error: This password is too weak.");
                event.preventDefault();
                return;
            }
        });
    }
});
document.addEventListener('DOMContentLoaded', function () {
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        document.body.classList.add("light");
    } else if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    let modeBtn = document.getElementById("mode");
    if (modeBtn) {
        modeBtn.onclick = changeTheme;
    }
});

function register() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    let message = document.getElementById("message");

    if (!username || !email || !password || !confirm) {
        message.innerText = "Fill all fields";
        message.style.color = "red";
        return;
    }

    if (password !== confirm) {
        message.innerText = "Passwords do not match";
        message.style.color = "red";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(user => user.email === email);

    if (exists) {
        message.innerText = "User already exists";
        message.style.color = "red";
    } else {
        users.push({
            username: username,
            email: email,
            password: password
        });

        localStorage.setItem("users", JSON.stringify(users));

        message.innerText = "Registered successfully!";
        message.style.color = "green";
    }
}

function changeTheme() {
    let body = document.body;

    if (body.classList.contains("dark")) {
        body.classList.remove("dark");
        body.classList.add("light");
        body.classList.add("light-mode");
        localStorage.setItem("theme", "light");
    } else if (body.classList.contains("light") || body.classList.contains("light-mode")) {
        body.classList.remove("light");
        body.classList.remove("light-mode");
        body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    } else {
        body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    }
}
let video = document.getElementById("aboutVideo");

if (video) {
    let observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play();
            } else {
                video.pause();
            }
        });
    }, {
        threshold: 0.6
    });

    observer.observe(video);
}
