const defaultProducts = [
    { id: 1, name: "Сандвич", basePrice: 3.50, icon: "🥪", available: true, ingredients: [
        { name: "Шунка", price: 1.00 }, { name: "Кашкавал", price: 0.80 }, { name: "Домати", price: 0.40 }, { name: "Краставици", price: 0.40 }, { name: "Майонеза", price: 0.30 }
    ]},
    { id: 2, name: "Картофки", basePrice: 2.50, icon: "🍟", available: true, ingredients: [
        { name: "Сирене", price: 1.00 }, { name: "Кетчуп", price: 0.30 }, { name: "Майонеза", price: 0.30 }, { name: "Чеснов сос", price: 0.50 }, { name: "Подправка за картофи", price: 0.20 }
    ]},
    { id: 3, name: "Бургер", basePrice: 5.00, icon: "🍔", available: true, ingredients: [
        { name: "Допълнително кюфте", price: 2.50 }, { name: "Чедър", price: 1.00 }, { name: "Бекон", price: 1.50 }, { name: "Кисели краставички", price: 0.40 }, { name: "BBQ сос", price: 0.50 }
    ]},
    { id: 4, name: "Минерална вода", basePrice: 1.00, icon: "💧", available: true, ingredients: [
        { name: "Студена (от хладилник)", price: 0.00 }
    ]},
    { id: 5, name: "Натурален сок", basePrice: 1.50, icon: "🧃", available: true, ingredients: [
        { name: "Вкус Ябълка", price: 0.00 }, { name: "Вкус Портокал", price: 0.00 }, { name: "Вкус Праскова", price: 0.00 }
    ]},
    { id: 6, name: "Ябълка", basePrice: 0.80, icon: "🍎", available: true, ingredients: [] },
    { id: 7, name: "Банан", basePrice: 1.00, icon: "🍌", available: true, ingredients: [] },
    { id: 8, name: "Кроасан с шоколад", basePrice: 1.60, icon: "🥐", available: true, ingredients: [] },
    { id: 9, name: "Вафла", basePrice: 0.90, icon: "🍫", available: true, ingredients: [] },
    { id: 10, name: "Чипс", basePrice: 2.20, icon: "🥔", available: true, ingredients: [
        { name: "Сол", price: 0.00 }, { name: "Паприка", price: 0.00 }, { name: "Сирене", price: 0.00 }
    ]}
];

window.onload = function() {
    initMenuStorage();
    loadAdminData();
    setInterval(renderOrders, 5000);
};

function initMenuStorage() {
    if (!localStorage.getItem('lavka_menu')) {
        localStorage.setItem('lavka_menu', JSON.stringify(defaultProducts));
    }
}

function loadAdminData() {
    renderOrders();
    renderMenuManager();
}

function renderOrders() {
    const orders = JSON.parse(localStorage.getItem('lavka_orders')) || [];
    const activeList = document.getElementById('active-orders-list');
    const completedList = document.getElementById('completed-orders-list');

    let totalRevenue = 0;
    let activeCount = 0;

    activeList.innerHTML = '';
    completedList.innerHTML = '';

    orders.forEach(order => {
        totalRevenue += parseFloat(order.total);
        const isCompleted = order.status === 'completed';

        const itemsHtml = order.items.map(item => {
            const ing = item.ingredients && item.ingredients.length > 0 
                ? `<span class="admin-ing">[${item.ingredients.join(', ')}]</span>` 
                : '';
            return `<div class="admin-order-item">• <strong>${item.name}</strong> ${ing}</div>`;
        }).join('');

        if (!isCompleted) {
            activeCount++;
            activeList.innerHTML += `
                <div class="live-order-card status-preparing">
                    <div class="live-order-top">
                        <span class="order-badge">#${order.id}</span>
                        <span class="order-customer">${order.customer}</span>
                        <span class="order-time">🕒 ${order.time}</span>
                    </div>
                    <div class="live-order-body">${itemsHtml}</div>
                    <div class="live-order-footer">
                        <strong class="order-price">${order.total} лв.</strong>
                        <button class="btn-complete" onclick="markAsCompleted(${order.id})">✓ Готова</button>
                    </div>
                </div>
            `;
        } else {
            completedList.innerHTML += `
                <div class="live-order-card status-done">
                    <div class="live-order-top">
                        <span class="order-badge done">#${order.id}</span>
                        <span class="order-customer">${order.customer}</span>
                        <span class="order-time">${order.time}</span>
                    </div>
                    <div class="live-order-body">${itemsHtml}</div>
                    <div class="live-order-footer">
                        <strong>${order.total} лв.</strong>
                        <span style="color: #28a745; font-weight: bold;">Готова за взимане</span>
                    </div>
                </div>
            `;
        }
    });

    if (activeList.innerHTML === '') activeList.innerHTML = '<p style="color:#777;">Няма чакащи поръчки.</p>';
    if (completedList.innerHTML === '') completedList.innerHTML = '<p style="color:#777;">Няма завършени поръчки.</p>';

    document.getElementById('kpi-total-orders').innerText = orders.length;
    document.getElementById('kpi-active-orders').innerText = activeCount;
    document.getElementById('kpi-revenue').innerText = `${totalRevenue.toFixed(2)} лв.`;
}

function markAsCompleted(orderId) {
    let orders = JSON.parse(localStorage.getItem('lavka_orders')) || [];
    orders = orders.map(o => {
        if (o.id === orderId) o.status = 'completed';
        return o;
    });
    localStorage.setItem('lavka_orders', JSON.stringify(orders));
    renderOrders();
}

function clearCompletedOrders() {
    let orders = JSON.parse(localStorage.getItem('lavka_orders')) || [];
    orders = orders.filter(o => o.status !== 'completed');
    localStorage.setItem('lavka_orders', JSON.stringify(orders));
    renderOrders();
}

function renderMenuManager() {
    const menu = JSON.parse(localStorage.getItem('lavka_menu')) || [];
    const container = document.getElementById('admin-menu-list');
    container.innerHTML = '';

    menu.forEach(prod => {
        const isAvailable = prod.available !== false;
        container.innerHTML += `
            <div class="menu-manager-row ${isAvailable ? '' : 'out-of-stock'}">
                <div class="menu-prod-info">
                    <span style="font-size: 1.6em;">${prod.icon}</span>
                    <div>
                        <strong>${prod.name}</strong>
                        <div style="color: #28a745; font-weight: bold;">${parseFloat(prod.basePrice).toFixed(2)} лв.</div>
                    </div>
                </div>
                <div class="menu-prod-actions">
                    <label class="switch">
                        <input type="checkbox" ${isAvailable ? 'checked' : ''} onchange="toggleAvailability(${prod.id})">
                        <span class="slider"></span>
                    </label>
                    <span class="stock-label">${isAvailable ? 'В наличност' : 'Изчерпан'}</span>
                    <button class="btn-delete-prod" onclick="deleteProduct(${prod.id})" title="Изтрий продукта">🗑️</button>
                </div>
            </div>
        `;
    });
}

function toggleAvailability(productId) {
    let menu = JSON.parse(localStorage.getItem('lavka_menu')) || [];
    menu = menu.map(p => {
        if (p.id === productId) p.available = (p.available === false) ? true : false;
        return p;
    });
    localStorage.setItem('lavka_menu', JSON.stringify(menu));
    renderMenuManager();
}

function addNewProduct() {
    const icon = document.getElementById('new-prod-icon').value.trim() || "🍽️";
    const name = document.getElementById('new-prod-name').value.trim();
    const price = parseFloat(document.getElementById('new-prod-price').value);

    if (!name || isNaN(price) || price <= 0) {
        alert("Моля, въведи валидно име и цена!");
        return;
    }

    let menu = JSON.parse(localStorage.getItem('lavka_menu')) || [];
    const newId = menu.length > 0 ? Math.max(...menu.map(p => p.id)) + 1 : 1;

    menu.push({
        id: newId,
        name: name,
        basePrice: price,
        icon: icon,
        available: true,
        ingredients: []
    });

    localStorage.setItem('lavka_menu', JSON.stringify(menu));
    
    document.getElementById('new-prod-icon').value = '';
    document.getElementById('new-prod-name').value = '';
    document.getElementById('new-prod-price').value = '';
    
    renderMenuManager();
}

function deleteProduct(productId) {
    if (!confirm("Сигурни ли сте, че искате да изтриете този продукт?")) return;
    let menu = JSON.parse(localStorage.getItem('lavka_menu')) || [];
    menu = menu.filter(p => p.id !== productId);
    localStorage.setItem('lavka_menu', JSON.stringify(menu));
    renderMenuManager();
}
