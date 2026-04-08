// ============================================
// PRODUCT DATABASE WITH 100 REALISTIC PRODUCTS
// ============================================
const products = generateProducts();

function generateProducts() {
    const templates = {
        pc: [
            {name: 'AMD Ryzen 9 7950X', brand: 'AMD', price: 699, description: 'High-performance gaming and workstation CPU'},
            {name: 'Intel Core i9-13900K', brand: 'Intel', price: 689, description: 'Top-tier gaming processor'},
            {name: 'RTX 4090 Graphics Card', brand: 'NVIDIA', price: 1599, description: 'Ultimate gaming GPU'},
            {name: '32GB DDR5 RAM', brand: 'Corsair', price: 189, description: 'High-speed memory for gaming and work'},
            {name: '2TB NVMe SSD', brand: 'Samsung', price: 149, description: 'Ultra-fast storage solution'},
            {name: '750W 80+ Gold PSU', brand: 'Corsair', price: 129, description: 'Reliable power supply for high-end builds'},
            {name: 'RTX 4070 Graphics Card', brand: 'NVIDIA', price: 799, description: 'Mid-range gaming GPU'},
            {name: 'Intel Core i5-13600K', brand: 'Intel', price: 289, description: 'Great for gaming and streaming'},
            {name: 'AMD Ryzen 5 5600X', brand: 'AMD', price: 199, description: 'Budget gaming CPU'},
            {name: '4TB NVMe SSD Pro', brand: 'Samsung', price: 349, description: 'Professional storage'}
        ],
        laptop: [
            {name: 'MacBook Pro 16"', brand: 'Apple', price: 2499, description: 'Premium laptop for professionals'},
            {name: 'Dell XPS 15', brand: 'Dell', price: 1799, description: 'High-performance ultrabook'},
            {name: 'ASUS ROG Gaming Laptop', brand: 'ASUS', price: 1999, description: 'Gaming powerhouse with RTX 4070'},
            {name: 'Lenovo ThinkPad Pro', brand: 'Lenovo', price: 1299, description: 'Business laptop with reliability'},
            {name: 'HP Envy 14', brand: 'HP', price: 1199, description: 'Sleek and powerful for creators'},
            {name: 'Dell XPS 13', brand: 'Dell', price: 999, description: 'Ultra-portable powerhouse'},
            {name: 'MacBook Air M2', brand: 'Apple', price: 1399, description: 'Lightweight and fast'},
            {name: 'ASUS ZenBook', brand: 'ASUS', price: 899, description: 'Budget-friendly powerbook'},
            {name: 'Lenovo Yoga Slim', brand: 'Lenovo', price: 1099, description: 'Flexible 2-in-1 laptop for work and play'},
            {name: 'HP Spectre x360', brand: 'HP', price: 1299, description: 'Premium convertible laptop for creators'}
        ],
        office: [
            {name: 'Monitor LG 27" 4K', brand: 'LG', price: 449, description: 'Crystal clear 4K display'},
            {name: 'Mechanical Keyboard RGB', brand: 'Razer', price: 159, description: 'Professional mechanical keyboard'},
            {name: 'Dell Monitor 24" FHD', brand: 'Dell', price: 199, description: 'Professional workplace monitor'},
            {name: 'Wireless Mouse Pro', brand: 'Razer', price: 79, description: 'Ergonomic wireless mouse'},
            {name: 'Desk Lamp LED', brand: 'Corsair', price: 49, description: 'Adjustable LED desk lamp'},
            {name: 'Monitor Stand Arm', brand: 'Dell', price: 89, description: 'Adjustable monitor arm mount'},
            {name: 'USB-C Hub 7-in-1', brand: 'ASUS', price: 59, description: 'Multi-port connectivity hub'},
            {name: 'Wireless Headphones', brand: 'Corsair', price: 129, description: 'Premium audio experience'},
            {name: 'Acer Workspace Monitor', brand: 'Acer', price: 239, description: 'Reliable office monitor for long work sessions'},
            {name: 'Logitech Webcam HD', brand: 'Logitech', price: 89, description: 'Crystal clear video calls for remote work'}
        ]
    };

    const imageMap = {
        pc: [
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=800&q=80'
        ],
        laptop: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80'
        ],
        office: [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80'
        ]
    };

    const priceFactor = {
        pc: 40,
        laptop: 80,
        office: 15
    };
    const counts = {
        pc: 40,
        laptop: 35,
        office: 25
    };
    const variants = ['Pro', 'Ultra', 'Max', 'SE', 'X', 'Plus', 'Prime', 'Elite'];
    const productList = [];
    let id = 1;

    Object.keys(counts).forEach(category => {
        const templateItems = templates[category];
        for (let i = 0; i < counts[category]; i++) {
            const template = templateItems[i % templateItems.length];
            const variantIndex = Math.floor(i / templateItems.length);
            const suffix = variantIndex > 0 ? ` ${variants[variantIndex % variants.length]}` : '';
            const name = `${template.name}${suffix}`;
            const extraPrice = variantIndex * priceFactor[category];
            const price = template.price + extraPrice;
            const imageSet = imageMap[category];
            const imageUrl = imageSet[i % imageSet.length];
            const rating = parseFloat((4 + Math.random()).toFixed(1));
            const reviews = Math.floor(Math.random() * 160) + 20;
            const isDeal = Math.random() < 0.15;

            productList.push({
                id: id++,
                name,
                category,
                price,
                brand: template.brand,
                image: imageUrl,
                description: template.description,
                stock: Math.floor(Math.random() * 20) + 1,
                rating,
                reviews,
                deal: isDeal
            });
        }
    });

    return productList;
}

const adminEmail = 'zherbahman780@gmail.com';
loadProductUpdates();

function loadProductUpdates() {
    const updates = JSON.parse(localStorage.getItem('productUpdates')) || {};
    products.forEach(product => {
        if (updates[product.id]) {
            if (typeof updates[product.id].stock === 'number') {
                product.stock = updates[product.id].stock;
            }
            if (typeof updates[product.id].price === 'number') {
                product.price = updates[product.id].price;
            }
        }
    });
}

function saveProductUpdates() {
    const updates = {};
    products.forEach(product => {
        updates[product.id] = {
            stock: product.stock,
            price: product.price
        };
    });
    localStorage.setItem('productUpdates', JSON.stringify(updates));
}

// ============================================
// STATE MANAGEMENT
// ============================================
let currentUser = null;
let currentFilter = 'all';
let selectedBrands = new Set();
let maxPrice = 10000;
let searchQuery = '';
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// AI Chatbot responses
const chatbotResponses = {
    hello: "👋 Hello! Welcome to PC Shop! I can help you with:\n• Finding the right PC components\n• Laptop recommendations\n• Budget suggestions\n• Product info\n• Shipping & returns\n• Technical support\n\nWhat can I help you with?",
    price: "💰 We have products ranging from $49 to $2,499! You can use the price filter on the left to find products in your budget.",
    gaming: "🎮 For gaming, I recommend:\n✓ High-end GPU (RTX 4080/4090)\n✓ Fast CPU (Intel i9 or AMD Ryzen 9)\n✓ 32GB+ RAM\n✓ 1TB+ SSD\n\nOur ASUS ROG Gaming Laptop is excellent!",
    work: "💼 For work/office:\n✓ Dell monitors for clarity\n✓ Ergonomic peripherals\n✓ Intel/AMD mid-range CPUs\n✓ 16GB RAM is plenty\n\nCheck our office equipment section!",
    laptop: "💻 Popular laptops:\n• MacBook Pro 16\" - Premium choice\n• Dell XPS 15 - Best Windows ultrabook\n• ASUS ROG - Gaming laptop\n• Lenovo ThinkPad - Business reliable\n\nWhich interests you?",
    support: "📞 24/7 Customer Support:\n☎️ Phone: +964 770 149 6915\n📧 Email: zherbahman780@gmail.com\n💬 Live Chat: Available now!\n✅ 30-day money-back guarantee",
    default: "I can help with:\n• Product recommendations\n• Price & specs info\n• Gaming builds\n• Work setups\n• Shipping info\n• Returns & support\n\nAsk me anything! 😊"
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile();
    loadBrands();
    loadTheme();
    renderProducts();
    updateCartDisplay();
    setupScrollButton();
    setupBackgroundAnimation();
});

function updateSearch(value) {
    searchQuery = value.trim().toLowerCase();
    renderProducts();
}

function loadTheme() {
    const theme = localStorage.getItem('pcShopTheme');
    if (theme === 'light') {
        document.body.classList.add('light-theme');
    }
}

function toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    localStorage.setItem('pcShopTheme', isLight ? 'light' : 'dark');
}

// ============================================
// GOOGLE AUTHENTICATION
// ============================================
function handleCredentialResponse(response) {
    const token = response.credential;
    
    // Decode JWT token (basic decoding)
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    
    currentUser = JSON.parse(jsonPayload);
    
    // Store user data
    localStorage.setItem('user', JSON.stringify(currentUser));
    
    displayUserProfile();
    console.log('User signed in:', currentUser);
}

function displayUserProfile() {
    const googleSignIn = document.querySelector('.g_id_signin');
    const userProfile = document.getElementById('user-profile');
    const userName = document.getElementById('user-name');
    const userAvatar = document.getElementById('user-avatar');
    const adminBadge = document.getElementById('admin-badge');
    const adminPanel = document.getElementById('admin-panel');
    
    if (googleSignIn) googleSignIn.style.display = 'none';
    userProfile.style.display = 'flex';
    userName.textContent = currentUser.name;
    userAvatar.src = currentUser.picture;
    
    if (currentUser.email === adminEmail) {
        adminBadge.style.display = 'block';
        adminPanel.style.display = 'block';
        renderAdminPanel();
    } else {
        adminBadge.style.display = 'none';
        adminPanel.style.display = 'none';
    }
}

function loadUserProfile() {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        displayUserProfile();
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('user');
    location.reload();
}

// ============================================
// PRODUCT FILTERING & DISPLAY
// ============================================
function loadBrands() {
    const brands = [...new Set(products.map(p => p.brand))].sort();
    const brandsList = document.getElementById('brands-list');
    
    brandsList.innerHTML = brands.map(brand => `
        <div class="brand-checkbox">
            <input type="checkbox" id="brand-${brand}" onchange="toggleBrand('${brand}')">
            <label for="brand-${brand}">${brand}</label>
        </div>
    `).join('');
}

function toggleBrand(brand) {
    if (selectedBrands.has(brand)) {
        selectedBrands.delete(brand);
    } else {
        selectedBrands.add(brand);
    }
    renderProducts();
}

function updatePriceFilter() {
    maxPrice = document.getElementById('price-slider').value;
    document.getElementById('price-value').textContent = '$' + parseInt(maxPrice).toLocaleString();
    renderProducts();
}

function filterProducts(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active-nav'));
    event.target.classList.add('active-nav');
    
    // Update section title
    const titles = {
        'all': 'All Products',
        'pc': 'PC Parts & Components',
        'laptop': 'Laptops',
        'office': 'Office Equipment'
    };
    document.getElementById('section-title').textContent = titles[category];
    
    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    
    let filtered = products;
    
    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    
    // Filter by brands
    if (selectedBrands.size > 0) {
        filtered = filtered.filter(p => selectedBrands.has(p.brand));
    }
    
    // Filter by price
    filtered = filtered.filter(p => p.price <= maxPrice);

    // Filter by search
    if (searchQuery) {
        filtered = filtered.filter(p => {
            const text = `${p.name} ${p.brand} ${p.description}`.toLowerCase();
            return text.includes(searchQuery);
        });
    }
    
    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">No products match your filters. Try adjusting your criteria.</p>';
        return;
    }
    
    grid.innerHTML = filtered.map(product => {
        const stars = Array.from({ length: 5 }, (_, index) => index < Math.round(product.rating) ? '★' : '☆').join('');
        return `
        <div class="product-card ${product.deal ? 'deal-card' : ''}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="brand-badge">${product.brand}</span>
                ${product.deal ? '<span class="product-badge">Hot Deal</span>' : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-meta">
                    <span class="product-stars">${stars}</span>
                    <span class="review-count">(${product.reviews})</span>
                </div>
                <p class="product-desc">${product.description}</p>
                <div class="product-stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}">
                    ${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </div>
                <div class="stock-level">
                    <div class="stock-bar" style="width: ${Math.min(100, Math.max(10, product.stock * 5))}%;"></div>
                </div>
                <div class="product-footer">
                    <span class="price">$${product.price}</span>
                    <button ${product.stock === 0 ? 'disabled class="btn btn-small btn-disabled"' : 'onclick="addToCart(' + product.id + ')" class="btn btn-small"'}>
                        ${product.stock === 0 ? 'Unavailable' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

function renderAdminPanel() {
    const adminList = document.getElementById('admin-product-list');
    adminList.innerHTML = products.map(product => `
        <div class="admin-row">
            <div>${product.name}</div>
            <div>${product.category}</div>
            <div><input type="number" min="0" step="1" value="${product.price}" onchange="updateAdminField(${product.id}, 'price', this.value)"></div>
            <div><input type="number" min="0" step="1" value="${product.stock}" onchange="updateAdminField(${product.id}, 'stock', this.value)"></div>
        </div>
    `).join('');
}

function updateAdminField(productId, field, value) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const numericValue = Math.max(0, Number(value));
    if (field === 'stock') {
        product.stock = numericValue;
    } else if (field === 'price') {
        product.price = numericValue;
    }
    saveProductUpdates();
    renderProducts();
    if (document.getElementById('admin-panel').style.display === 'block') {
        renderAdminPanel();
    }
}

// ============================================
// SHOPPING CART MANAGEMENT
// ============================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (product.stock === 0) {
        showNotification('This item is out of stock');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            showNotification('Not enough stock available');
            return;
        }
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartDisplay();
    
    showNotification(`Added ${product.name} to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartDisplay();
    }
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartDisplay();
        showNotification('Cart cleared');
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const subtotal = document.getElementById('cart-subtotal');
    const tax = document.getElementById('cart-tax');
    const total = document.getElementById('cart-total');
    
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = itemCount;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 20px;">Your cart is empty</p>';
        subtotal.textContent = '0';
        tax.textContent = '0';
        total.textContent = '0';
        return;
    }
    
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxAmount = subtotalAmount * 0.1;
    const totalAmount = subtotalAmount + taxAmount;
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price} each</p>
            </div>
            <div class="cart-item-controls">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <input type="number" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)" min="1">
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-price">
                <p>$${(item.price * item.quantity).toFixed(2)}</p>
                <button onclick="removeFromCart(${item.id})" class="btn-remove">Remove</button>
            </div>
        </div>
    `).join('');
    
    subtotal.textContent = subtotalAmount.toFixed(2);
    tax.textContent = taxAmount.toFixed(2);
    total.textContent = totalAmount.toFixed(2);
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function checkout() {
    if (!currentUser) {
        alert('Please sign in with Google to proceed with checkout');
        return;
    }
    
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    // Populate payment modal
    const orderItemsDiv = document.getElementById('payment-order-items');
    orderItemsDiv.innerHTML = cart.map(item => `
        <div class="payment-item">
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    document.getElementById('payment-subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('payment-tax').textContent = tax.toFixed(2);
    document.getElementById('payment-total').textContent = total.toFixed(2);
    document.getElementById('pay-button-text').textContent = `Pay $${total.toFixed(2)}`;

    // Show payment modal
    const modal = document.getElementById('payment-modal');
    const overlay = document.getElementById('payment-overlay');
    modal.classList.add('active');
    overlay.classList.add('active');
    
    // Initialize Stripe when modal opens
    setTimeout(() => initStripe(), 100);
}

// Stripe Configuration
let stripe = null;
let elements = null;
let cardElement = null;

const STRIPE_PUBLISHABLE_KEY = 'pk_test_51234567890abcdefghijk'; // Replace with your Stripe key

function initStripe() {
    if (STRIPE_PUBLISHABLE_KEY === 'pk_test_1234567890abcdefghijk') {
        console.warn('⚠️ Stripe key not configured. Update STRIPE_PUBLISHABLE_KEY in main.js with your real key from https://dashboard.stripe.com');
    }
    
    if (!stripe) {
        stripe = Stripe(STRIPE_PUBLISHABLE_KEY);
        elements = stripe.elements();
        cardElement = elements.create('card', {
            style: {
                base: {
                    fontSize: '14px',
                    color: '#111827',
                    '::placeholder': { color: '#9ca3af' },
                    lineHeight: '1.4'
                },
                invalid: { color: '#dc3545' }
            }
        });
        cardElement.mount('#card-element');
        cardElement.addEventListener('change', displayCardError);
    }
}

function displayCardError(event) {
    const displayError = document.getElementById('card-errors');
    if (event.error) {
        displayError.textContent = event.error.message;
    } else {
        displayError.textContent = '';
    }
}

async function handlePaymentSubmit(event) {
    event.preventDefault();
    if (!stripe) initStripe();

    const cardName = document.getElementById('card-name').value.trim();
    const email = document.getElementById('billing-email').value.trim();
    const phone = document.getElementById('billing-phone').value.trim();
    const address = document.getElementById('billing-address').value.trim();
    const city = document.getElementById('billing-city').value.trim();
    const country = document.getElementById('billing-country').value.trim();

    if (!cardName || !email || !phone || !address || !city || !country) {
        alert('Please fill in all billing details');
        return;
    }

    const payBtn = document.getElementById('pay-button');
    payBtn.disabled = true;
    payBtn.textContent = '💳 Processing Payment...';

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = Math.round(subtotal * 1.1 * 100); // Amount in cents

    try {
        // Create payment method from card
        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
            billing_details: {
                name: cardName,
                email: email,
                phone: phone,
                address: {
                    line1: address,
                    city: city,
                    country: country
                }
            }
        });

        if (error) {
            document.getElementById('card-errors').textContent = error.message;
            payBtn.disabled = false;
            payBtn.textContent = 'Pay with Stripe';
            return;
        }

        // In production, send paymentMethod.id to backend to create charge
        // For demo: simulate successful payment
        const isTestMode = STRIPE_PUBLISHABLE_KEY.includes('pk_test');
        
        if (isTestMode) {
            console.log('✅ Test Mode - Simulating successful payment');
            console.log('Payment Method ID:', paymentMethod.id);
            console.log('Amount:', total / 100, 'USD');
            
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 2000));
        } else {
            // In production, make real charge via backend
            const response = await fetch('/api/charge', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    paymentMethodId: paymentMethod.id,
                    amount: total,
                    currency: 'usd',
                    description: `PC Shop Order - ${cart.length} items`
                })
            });
            const result = await response.json();
            if (result.error) throw new Error(result.error);
        }

        // Payment successful
        const orderData = {
            user: currentUser.email,
            items: cart,
            total: subtotal * 1.1,
            cardLast4: (await stripe.retrievePaymentMethod(paymentMethod.id)).paymentMethod?.card?.last4 || 'xxxx',
            billingCity: city,
            date: new Date().toLocaleString(),
            status: 'Paid',
            stripePaymentId: paymentMethod.id
        };

        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(orderData);
        localStorage.setItem('orders', JSON.stringify(orders));

        // Update stock
        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (product) {
                product.stock = Math.max(0, product.stock - item.quantity);
            }
        });
        saveProductUpdates();
        renderProducts();

        // Clear cart
        cart = [];
        saveCart();
        updateCartDisplay();

        showNotification(`✅ Payment Success! Order #${Math.random().toString(36).substr(2, 9).toUpperCase()} - Confirmation sent to ${email}`);
        closePaymentModal();
        toggleCart();
        
        payBtn.disabled = false;
        payBtn.textContent = 'Pay with Stripe';
        
    } catch (err) {
        console.error('Payment error:', err);
        document.getElementById('card-errors').textContent = err.message || 'Payment failed. Please try again.';
        payBtn.disabled = false;
        payBtn.textContent = 'Pay with Stripe';
    }
}


// ============================================
// UI UTILITIES
// ============================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupScrollButton() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    const partsBtn = document.getElementById('scrollPartsBtn');
    partsBtn.style.display = 'block';

    window.addEventListener('scroll', () => {
        const scrolled = document.body.scrollTop > 200 || document.documentElement.scrollTop > 200;
        if (scrolled) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
}

function toggleFilterSidebar() {
    const sidebar = document.getElementById('filter-sidebar');
    const overlay = document.getElementById('filter-overlay');
    const isActive = sidebar.classList.contains('active');
    
    if (isActive) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    } else {
        sidebar.classList.add('active');
        overlay.classList.add('active');
    }
}

function scrollToProducts() {
    const section = document.getElementById('products-section');
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// AI CHATBOT FUNCTIONALITY
// ============================================
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot-container');
    chatbot.classList.toggle('active');
}

function sendChatMessage() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Get AI response
    setTimeout(() => {
        const response = getAIResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${sender}-message`;
    messageDiv.innerHTML = `<p>${text}</p>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Check for keywords
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return chatbotResponses.hello;
    }
    if (message.includes('price') || message.includes('cost') || message.includes('cheap')) {
        return chatbotResponses.price;
    }
    if (message.includes('gaming') || message.includes('game') || message.includes('gamer')) {
        return chatbotResponses.gaming;
    }
    if (message.includes('work') || message.includes('office') || message.includes('business')) {
        return chatbotResponses.work;
    }
    if (message.includes('laptop') || message.includes('computer') || message.includes('pc')) {
        return chatbotResponses.laptop;
    }
    if (message.includes('support') || message.includes('help') || message.includes('contact') || message.includes('phone')) {
        return chatbotResponses.support;
    }
    if (message.includes('brand') || message.includes('company') || message.includes('manufacturer')) {
        return "We carry top brands:\nIntel, AMD, NVIDIA, Corsair, Samsung, Apple, Dell, ASUS, Lenovo, HP, LG, Razer\n\nEach brand specializes in different products. Which brand are you interested in?";
    }
    if (message.includes('return') || message.includes('refund') || message.includes('guarantee')) {
        return "✅ Satisfaction Guarantee:\n• 30-day money-back guarantee\n• Free returns\n• No questions asked\n\nContact support for details: zherbahman780@gmail.com";
    }
    if (message.includes('thanks') || message.includes('thank you') || message.includes('appreciate')) {
        return "You're welcome! 😊 Happy to help. Is there anything else I can assist you with?";
    }
    if (message.includes('bye') || message.includes('goodbye')) {
        return "Goodbye! Thanks for visiting PC Shop. Come back soon! 👋";
    }
    
    return chatbotResponses.default;
}

// ============================================
// BACKGROUND ANIMATION
// ============================================
function setupBackgroundAnimation() {
    const canvas = document.getElementById('background-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const matrix = "01";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
    
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0f0';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrix[Math.floor(Math.random() * matrix.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    function animate() {
        draw();
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const newColumns = canvas.width / fontSize;
        drops.length = 0;
        for (let x = 0; x < newColumns; x++) {
            drops[x] = Math.random() * canvas.height / fontSize;
        }
    });
}