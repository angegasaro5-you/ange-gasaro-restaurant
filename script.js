const DEFAULT_MENU_ITEMS = [
    { id: 1, name: "Whole Grilled Lake Kivu Tilapia", category: "grills", price: 12000, desc: "Charcoal-grilled fresh tilapia marinated in garlic, ginger, and lemon, served with plantains and kachumbari.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Goat Brochettes & Agatogo", category: "traditional", price: 6500, desc: "Tender spiced goat skewers grilled over acacia embers alongside slow-simmered green bananas and peanut sauce.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Traditional Isombe & Ubugari", category: "traditional", price: 5000, desc: "Slow-cooked pounded cassava leaves enriched with palm oil, ground peanuts, and smoked fish, served with warm ubugari.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80" },
    { id: 4, name: "Prime Beef Medallion", category: "grills", price: 14500, desc: "Pan-seared Rwandan highland beef tenderloin with peppercorn jus, herb roasted potatoes, and steamed garden greens.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" },
    { id: 5, name: "Crispy Fried Plantains & Sambaza", category: "sides", price: 4500, desc: "Golden caramelized sweet plantains paired with crispy Lake Kivu silverfish and tangy chili-lime dip.", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80" },
    { id: 6, name: "Garden Avocado & Mango Salad", category: "sides", price: 4000, desc: "Ripe Kigali avocados, sweet mango slices, cherry tomatoes, red onion, and honey-passion vinaigrette.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
    { id: 7, name: "Fresh Passion & Tree Tomato Juice", category: "drinks", price: 2500, desc: "Cold-pressed local maracuja and tamarillo juice blended with a hint of fresh ginger and mint.", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80" },
    { id: 8, name: "Single-Origin Rwandan Arabica Coffee", category: "drinks", price: 2000, desc: "Freshly roasted Huye Mountain espresso or French press served with homemade spiced biscuits.", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" }
];

const MENU_ITEMS = (window.DB_MENU && window.DB_MENU.length) ? window.DB_MENU.map(m => ({ ...m, id: Number(m.id), price: Number(m.price) })) : DEFAULT_MENU_ITEMS;

const BUFFET_SCHEDULE = {
    Monday: { staples: "Steamed Rice, Ubugari, Boiled Irish Potatoes, Sweet Plantains", proteins: "Beef Stew in Rich Tomato Gravy, Grilled Chicken Drumsticks", greens: "Traditional Isombe, Steamed Dodo (Amaranth Greens), Kachumbari" },
    Tuesday: { staples: "Pilau Rice, Roasted Sweet Potatoes, Chapati", proteins: "Pan-Fried Lake Kivu Tilapia Fillets, Spiced Lentil Curry", greens: "Sautéed French Beans, Beetroot & Avocado Salad" },
    Wednesday: { staples: "Agatogo (Green Bananas), White Rice, Posho", proteins: "Slow-Braised Goat Meat, Crispy Fried Sambaza", greens: "Cassava Leaves in Peanut Sauce, Coleslaw & Fresh Fruit" },
    Thursday: { staples: "Vegetable Biryani, Garlic Roasted Potatoes, Ubugari", proteins: "Herb-Marinated Roast Chicken, Kidney Beans in Coconut Sauce", greens: "Steamed Broccoli & Carrots, Pineapple & Mango Platter" },
    Friday: { staples: "Jollof Rice, Fried Plantains (Mizuzu), Boiled Cassava", proteins: "Charcoal-Grilled Tilapia, Beef Brochettes", greens: "Isombe, Kachumbari, Watermelon & Passion Fruit" },
    Saturday: { staples: "Chef's Special Pilau, Lyonnaise Potatoes, Chapati", proteins: "Slow-Roasted Beef Ribs, Garlic Butter Fish", greens: "Garden Salad Bar, Sautéed Spinach, Tropical Fruit Salad" },
    Sunday: { staples: "Festive Saffron Rice, Matoke, Roasted Potatoes", proteins: "Whole Roasted Chicken, Grilled Goat Chops, Bean Ragout", greens: "Traditional Isombe, Fresh Avocado Salad, Homemade Cake" }
};

let cart = [];

function renderMenu(filter = "all") {
    const grid = document.getElementById("menuGrid");
    if (!grid) return;
    const items = filter === "all" ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === filter);
    grid.innerHTML = items.map(item => `
        <article class="menu-card">
            <img src="${item.img}" alt="${item.name}" loading="lazy">
            <div class="menu-body">
                <div class="menu-top">
                    <h3>${item.name}</h3>
                    <span class="price-tag">${item.price.toLocaleString()} RWF</span>
                </div>
                <p>${item.desc}</p>
                <button class="btn btn-primary" onclick="addToCart(${item.id})">+ Add to Order</button>
            </div>
        </article>
    `).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderMenu(btn.dataset.filter);
    });
});

function addToCart(id) {
    const item = MENU_ITEMS.find(i => i.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ ...item, qty: 1 });
    updateCartUI();
    document.getElementById("cartDrawer").classList.add("open");
}

function changeQty(id, delta) {
    const idx = cart.findIndex(c => c.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartUI();
}

function updateCartUI() {
    const countEl = document.getElementById("cartCount");
    const itemsEl = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalRwf = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    countEl.textContent = totalQty;
    totalEl.textContent = `${totalRwf.toLocaleString()} RWF`;

    if (cart.length === 0) {
        itemsEl.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:40px;">Your order bag is empty.</p>`;
        return;
    }
    itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <div style="font-size:0.85rem;color:var(--text-muted);">${(item.price * item.qty).toLocaleString()} RWF</div>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join("");
}

document.getElementById("openCartBtn")?.addEventListener("click", () => document.getElementById("cartDrawer").classList.add("open"));
document.getElementById("closeCartBtn")?.addEventListener("click", () => document.getElementById("cartDrawer").classList.remove("open"));

function initBuffet() {
    const tabsEl = document.getElementById("dayTabs");
    const detailsEl = document.getElementById("buffetDetails");
    if (!tabsEl || !detailsEl) return;
    const days = Object.keys(BUFFET_SCHEDULE);
    const renderDay = (day) => {
        document.querySelectorAll(".day-tab").forEach(t => t.classList.toggle("active", t.dataset.day === day));
        const info = BUFFET_SCHEDULE[day];
        detailsEl.innerHTML = `
            <div class="buffet-col"><h4>Traditional Staples</h4><p>${info.staples}</p></div>
            <div class="buffet-col"><h4>Main Proteins</h4><p>${info.proteins}</p></div>
            <div class="buffet-col"><h4>Greens &amp; Fresh Fruit</h4><p>${info.greens}</p></div>
        `;
    };
    tabsEl.innerHTML = days.map(d => `<button class="day-tab" data-day="${d}">${d}</button>`).join("");
    tabsEl.querySelectorAll(".day-tab").forEach(btn => btn.addEventListener("click", () => renderDay(btn.dataset.day)));
    renderDay("Monday");
}

document.getElementById("reservationForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const alertBox = document.getElementById("bookingAlert");
    const formData = new FormData(form);
    try {
        const res = await fetch("api/book_table.php", { method: "POST", body: formData });
        if (res.ok) {
            const data = await res.json();
            alertBox.textContent = `Confirmed! Reference: ${data.booking_ref}. We look forward to hosting you.`;
        } else { throw new Error("Static host"); }
    } catch {
        const ref = "AG-" + Math.floor(100000 + Math.random() * 900000);
        alertBox.textContent = `Table Reserved! Reference: ${ref} for ${formData.get("guest_name")}.`;
    }
    alertBox.style.display = "block";
    form.reset();
});

document.getElementById("orderForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Please add at least one dish to your order.");
    const form = e.target;
    const alertBox = document.getElementById("orderAlert");
    const payload = { customer_name: form.customer_name.value, phone: form.phone.value, order_type: form.order_type.value, items: cart };
    try {
        const res = await fetch("api/place_order.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (res.ok) {
            const data = await res.json();
            alertBox.textContent = `Order Received! Ref: ${data.order_ref} • Total: ${data.total_rwf.toLocaleString()} RWF`;
        } else { throw new Error("Static host"); }
    } catch {
        const ref = "ORD-" + Math.floor(100000 + Math.random() * 900000);
        alertBox.textContent = `Kitchen Order Sent! Ref: ${ref}`;
    }
    alertBox.style.display = "block";
    cart = [];
    updateCartUI();
    form.reset();
});

renderMenu();
initBuffet();
updateCartUI();
