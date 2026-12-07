// Списък с всички продукти в лавката
const products = [
    // Основни храни
    {
        id: 1,
        name: "Сандвич",
        basePrice: 3.50,
        icon: "🥪",
        ingredients: [
            { name: "Шунка", price: 1.00 },
            { name: "Кашкавал", price: 0.80 },
            { name: "Домати", price: 0.40 },
            { name: "Краставици", price: 0.40 },
            { name: "Майонеза", price: 0.30 }
        ]
    },
    {
        id: 2,
        name: "Картофки",
        basePrice: 2.50,
        icon: "🍟",
        ingredients: [
            { name: "Сирене", price: 1.00 },
            { name: "Кетчуп", price: 0.30 },
            { name: "Майонеза", price: 0.30 },
            { name: "Чеснов сос", price: 0.50 },
            { name: "Подправка за картофи", price: 0.20 }
        ]
    },
    {
        id: 3,
        name: "Бургер",
        basePrice: 5.00,
        icon: "🍔",
        ingredients: [
            { name: "Допълнително кюфте", price: 2.50 },
            { name: "Чедър", price: 1.00 },
            { name: "Бекон", price: 1.50 },
            { name: "Кисели краставички", price: 0.40 },
            { name: "BBQ сос", price: 0.50 }
        ]
    },

    // Напитки
    {
        id: 4,
        name: "Минерална вода",
        basePrice: 1.00,
        icon: "💧",
        ingredients: [
            { name: "Студена (от хладилник)", price: 0.00 }
        ]
    },
    {
        id: 5,
        name: "Натурален сок",
        basePrice: 1.50,
        icon: "🧃",
        ingredients: [
            { name: "Вкус Ябълка", price: 0.00 },
            { name: "Вкус Портокал", price: 0.00 },
            { name: "Вкус Праскова", price: 0.00 }
        ]
    },

    // Плодове
    {
        id: 6,
        name: "Ябълка",
        basePrice: 0.80,
        icon: "🍎",
        ingredients: []
    },
    {
        id: 7,
        name: "Банан",
        basePrice: 1.00,
        icon: "🍌",
        ingredients: []
    },

    // Сладки и чипсове
    {
        id: 8,
        name: "Кроасан с шоколад",
        basePrice: 1.60,
        icon: "🥐",
        ingredients: []
    },
    {
        id: 9,
        name: "Вафла",
        basePrice: 0.90,
        icon: "🍫",
        ingredients: []
    },
    {
        id: 10,
        name: "Чипс",
        basePrice: 2.20,
        icon: "🥔",
        ingredients: [
            { name: "Сол", price: 0.00 },
            { name: "Паприка", price: 0.00 },
            { name: "Сирене", price: 0.00 }
        ]
    }
];

let currentProduct = null;
let cart = [];

window.onload = function() {
    renderProducts();
    renderOrdersHistory();
};

// Показване на всички карти на екрана
function renderProducts() {
    const list = document.getElementById('products-list');
    list.innerHTML = '';

    products.forEach(product => {
        const priceLabel = product.ingredients.length > 0 
            ? `От ${product.basePrice.toFixed(2)} лв.` 
            : `${product.basePrice.toFixed(2)} лв.`;

        list.innerHTML += `
            <div class="product-card" onclick="openModal(${product.id})">
                <div class="product-icon">${product.icon}</div>
                <h3>${product.name}</h3>
                <p class="price-tag">${priceLabel}</p>
            </div>
        `;
    });
}

// Отваряне на прозореца
function openModal(productId) {
    currentProduct = products.find(p => p.id === productId);
    
    document.getElementById('modal-title').innerText = `${currentProduct.icon} ${currentProduct.name}`;
    document.getElementById('modal-base-price').innerText = currentProduct.basePrice.toFixed(2);
    
    const ingContainer = document.getElementById('modal-ingredients');
    const modalSubtitle = document.getElementById('modal-subtitle');
    ingContainer.innerHTML = '';

    if (currentProduct.ingredients.length === 0) {
        modalSubtitle.style.display = 'none';
        ingContainer.innerHTML = '<p style="color:#666; font-size:0.95em;">Този продукт няма допълнителни съставки.</p>';
    } else {
        modalSubtitle.style.display = 'block';
        currentProduct.ingredients.forEach(ing => {
            const priceText = ing.price > 0 ? `+${ing.price.toFixed(2)} лв.` : 'Безплатно';
            ingContainer.innerHTML += `
                <label class="ingredient-item">
                    <span>
                        <input type="checkbox" value="${ing.name}" data-price="${ing.price}" onchange="calculateModalPrice()">
                        ${ing.name}
                    </span>
                    <span>${priceText}</span>
                </label>
            `;
        });
    }

    calculateModalPrice();
    document.getElementById('ingredient-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('ingredient-modal').style.display = 'none';
}

// Преизчисляване на цената
function calculateModalPrice() {
    let total = currentProduct.basePrice;
    const checkboxes = document.querySelectorAll('#modal-ingredients input[type="checkbox"]:checked');
    
    checkboxes.forEach(cb => {
        total += parseFloat(cb.getAttribute('data-price'));
    });

    document.getElementById('modal-current-price').innerText = total.toFixed(2);
}

// Добавяне в количката
function addToCart() {
    const checkboxes = document.querySelectorAll('#modal-ingredients input[type="checkbox"]:checked');
    let selectedIngredients = [];
    let itemTotal = currentProduct.basePrice;

    checkboxes.forEach(cb => {
        selectedIngredients.push(cb.value);
        itemTotal += parseFloat(cb.getAttribute('data-price'));
    });

    cart.push({
        name: currentProduct.name,
        ingredients: selectedIngredients,
        price: itemTotal
    });

    updateCartUI();
    closeModal();
}

// Обновяване на количката
function updateCartUI() {
    const cartDiv = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartDiv.innerHTML = "Количката е празна.";
        document.getElementById('cart-total').innerText = "Общо: 0.00 лв.";
        return;
    }

    cartDiv.innerHTML = '';
    let grandTotal = 0;

    cart.forEach((item, index) => {
        grandTotal += item.price;
        const ingText = item.ingredients.length > 0 ? `(${item.ingredients.join(', ')})` : '';
        
        cartDiv.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong> <small>${ingText}</small>
                </div>
                <div>
                    <strong>${item.price.toFixed(2)} лв.</strong>
                    <span class="remove-btn" onclick="removeFromCart(${index})">✖</span>
                </div>
            </div>
        `;
    });

    document.getElementById('cart-total').innerText = `Общо: ${grandTotal.toFixed(2)} лв.`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Финализиране на поръчката
function submitOrder() {
    if (cart.length === 0) {
        alert("Моля, добави поне един продукт в количката!");
        return;
    }

    const customerName = document.getElementById('customer-name').value.trim() || "Ученик";
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

    let savedOrders = JSON.parse(localStorage.getItem('lavka_orders')) || [];
    
    const newOrder = {
        id: savedOrders.length + 1,
        customer: customerName,
        items: cart,
        total: totalPrice.toFixed(2),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    savedOrders.unshift(newOrder);
    localStorage.setItem('lavka_orders', JSON.stringify(savedOrders));

    alert(`Поръчка #${newOrder.id} за ${customerName} е приета успешно!`);
    
    cart = [];
    document.getElementById('customer-name').value = '';
    updateCartUI();
    renderOrdersHistory();
}

function renderOrdersHistory() {
    const ordersList = document.getElementById('orders-list');
    const savedOrders = JSON.parse(localStorage.getItem('lavka_orders')) || [];

    if (savedOrders.length === 0) {
        ordersList.innerHTML = "Няма направени поръчки.";
        return;
    }

    ordersList.innerHTML = '';
    savedOrders.forEach(order => {
        const itemsSummary = order.items.map(i => 
            `${i.name} ${i.ingredients.length ? '[' + i.ingredients.join(', ') + ']' : ''}`
        ).join(' + ');

        ordersList.innerHTML += `
            <div class="order-card">
                <strong>Поръчка #${order.id}</strong> (${order.time}) - <strong>${order.customer}</strong><br>
                <small>${itemsSummary}</small><br>
                <strong>Общо: ${order.total} лв.</strong>
            </div>
        `;
    });
}

function clearHistory() {
    localStorage.removeItem('lavka_orders');
    renderOrdersHistory();
}
