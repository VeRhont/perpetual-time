function openCartModal() {
    const modal = document.getElementById('cart_modal');
    modal.style.display = 'flex';
    renderCartItems();
}

function closeCartModal() {
    const modal = document.getElementById('cart_modal');
    modal.style.display = 'none';
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart_items');
    const cartTotalAmount = document.getElementById('cart_total_amount');
    const orderFormContainer = document.getElementById('order_form_container');
    
    cartTotalAmount.textContent = formatPrice(cart.total);
    
    if (cart.items.length === 0) {
        orderFormContainer.style.display = 'none';
        cartItemsContainer.innerHTML = `
            <div class="cart_empty">
                <p>Корзина пуста</p>
                <p>Добавьте часы из каталога</p>
            </div>
        `;
        return;
    } else {
        orderFormContainer.style.display = 'block';
    }

    cartItemsContainer.innerHTML = '';
    
    cart.items.forEach(item => {
        const cartItemHTML = `
            <div class="cart_item" data-id="${item.id}">
                <div class="cart_item_info">
                    <div class="cart_item_name">${item.name}</div>
                    <div class="cart_item_price">${formatPrice(item.price)} ₽ × ${item.quantity}</div>
                </div>
                <div class="cart_item_quantity">
                    <button class="quantity_button minus" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity_button plus" data-id="${item.id}">+</button>
                </div>
                <button class="cart_item_remove" data-id="${item.id}">🗑️</button>
            </div>
        `;
        cartItemsContainer.innerHTML += cartItemHTML;
    });
    
    addCartEventListeners();
}



function isFormValid() {
    const firstName = document.getElementById('first_name').value.trim();
    const lastName = document.getElementById('last_name').value.trim();
    const address = document.getElementById('address').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    if (!firstName || !lastName || !address || !phone) {
        alert('Пожалуйста, заполните все обязательные поля.');
        return false;
    }

    if (!validatePhone(phone)) {
        alert('Пожалуйста, введите корректный номер телефона.');
        return false;
    }
    
    return true;
}


function addCartEventListeners() {
    const plusButtons = document.querySelectorAll('.quantity_button.plus');
    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const watchId = parseInt(this.getAttribute('data-id'));
            updateCartItemQuantity(watchId, 1);
        });
    });
    
    const minusButtons = document.querySelectorAll('.quantity_button.minus');
    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const watchId = parseInt(this.getAttribute('data-id'));
            updateCartItemQuantity(watchId, -1);
        });
    });
    
    const removeButtons = document.querySelectorAll('.cart_item_remove');
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const watchId = parseInt(this.getAttribute('data-id'));
            removeFromCart(watchId);
        });
    });
}


function updateCartItemQuantity(watchId, change) {
    const item = cart.items.find(item => item.id === watchId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(watchId);
        return;
    }
    
    updateCartTotals();
    renderCartItems();
}


function removeFromCart(watchId) {
    cart.items = cart.items.filter(item => item.id !== watchId);
    updateCartTotals();
    renderCartItems(); 
}


function setupCheckoutButton() {
    const checkoutButton = document.getElementById('checkout_button');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', function() {
            if (cart.items.length === 0) {
                alert('Корзина пуста! Добавьте товары перед оформлением заказа.');
                return;
            }
            if (!isFormValid()) {
                return;
            }
            createOrder();
        });
    }
}

function createOrder() {
    alert('Заказ создан!');
    
    clearCart();
    clearForm();
    closeCartModal();
}


function clearCart() {
    cart.items = [];
    cart.total = 0;
    cart.count = 0;
    saveCartToStorage();
    updateCartDisplay();
    renderCartItems();
}


function clearForm() {
    document.getElementById('first_name').value = '';
    document.getElementById('last_name').value = '';
    document.getElementById('address').value = '';
    document.getElementById('phone').value = '';
}