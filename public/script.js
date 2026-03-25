// Utility for toast notifications
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    } else {
        alert(message);
    }
}

// Update UI based on User Login Status
function updateNav() {
    const navLinks = document.getElementById('nav-links');
    if (!navLinks) return;

    const user = JSON.parse(localStorage.getItem('currentUser'));
    const loginNav = document.getElementById('login-nav');

    if (user && loginNav) {
        loginNav.innerHTML = 'Logout';
        loginNav.onclick = (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            updateNav();
            showToast('Logged out successfully');
            if (window.location.pathname.includes('cart')) {
                window.location.href = '/';
            }
        };
    } else if (!user && loginNav) {
        loginNav.innerHTML = 'Login';
        loginNav.href = '/login.html';
        loginNav.onclick = null;
    }
}

// Load products for main page
async function loadProducts() {
    try {
        const res = await fetch("/api/products");
        const data = await res.json();

        const productsContainer = document.getElementById("products");
        if (!productsContainer) return;

        if (!data || data.length === 0) {
            productsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 4rem 0;">No products found in the database.</div>';
            return;
        }

        let html = "";
        data.forEach((p, i) => {
            const imageHtml = p.image ? `<img src="${p.image}" alt="${p.name}" class="product-image">` : '';
            html += `
            <div class="product-card" style="animation-delay: ${i * 0.1}s">
                ${imageHtml}
                <h3>${p.name || 'Unnamed Product'}</h3>
                <p class="product-desc">${p.description || 'Premium quality item built to last with exquisite craftsmanship.'}</p>
                <div class="product-footer">
                    <span class="product-price">$${p.price || '0.00'}</span>
                    <button class="add-to-cart-btn" onclick="addToCart('${p._id}', '${p.name}', ${p.price})">Add to Cart</button>
                </div>
            </div>
            `;
        });
        productsContainer.innerHTML = html;
        updateCartCount();
    } catch (e) {
        console.error('Error fetching products', e);
        const productsContainer = document.getElementById("products");
        if (productsContainer) {
            productsContainer.innerHTML = '<div style="color: #ef4444;">Failed to load products. Ensure the server is running.</div>';
        }
    }
}

// Global scope definition for functions to be called via onclick attributes
window.addToCart = function (id, name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showToast(`${name} added to cart`);
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    const cartNav = document.getElementById('cart-nav');
    if (cartNav) {
        cartNav.textContent = `Cart (${count})`;
    }
}

// Initialize logic applicable to all pages
document.addEventListener('DOMContentLoaded', () => {
    updateNav();
    updateCartCount();
});
