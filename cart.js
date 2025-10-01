let cart = {
    items: [],
    total: 0,
    count: 0
};

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('perpetualTimeCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

function saveCartToStorage() {
    localStorage.setItem('perpetualTimeCart', JSON.stringify(cart));
}


function addToCart(watchId) {
    const watch = watches.find(w => w.id === watchId);
    if (!watch) return;

    const existingItem = cart.items.find(item => item.id === watchId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.items.push({
            id: watch.id,
            name: watch.name,
            price: watch.price,
            quantity: 1
        });
    }

    updateCartTotals();
}


function updateCartTotals() {
    cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cart.count = cart.items.reduce((count, item) => count + item.quantity, 0);

    saveCartToStorage();
    updateCartDisplay();
}


function updateCartDisplay() {
    const cartTotalElement = document.querySelector('.cart_info_total');
    const cartButtonElement = document.querySelector('.cart_info_button');
    
    if (cartTotalElement) {
        cartTotalElement.textContent = `Сумма: ${formatPrice(cart.total)}`;
    }
    
    if (cartButtonElement) {
        cartButtonElement.textContent = `🛒 Корзина (${cart.count})`;
    }
}
