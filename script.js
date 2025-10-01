function setupCheckoutButton() {
    const checkoutButton = document.getElementById('checkout_button');
    if (!checkoutButton) return;

    checkoutButton.addEventListener('click', function() {
        if (cart.items.length === 0) {
            alert('Корзина пуста!');
            return;
        }
        alert('Заказ оформлен! Спасибо за покупку!');
        cart.items = [];
        cart.total = 0;
        cart.count = 0;

        saveCartToStorage();
        updateCartDisplay();
        closeCartModal();
        renderCartItems();
    });
    
}

function createProductCard(product) {
    return `
        <article class="product_card" data-id="${product.id}">
            <div class="product_card_image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product_card_content">
                <h3 class="product_card_title">${product.name}</h3>
                <p class="product_card_price">${formatPrice(product.price)} ₽</p>
                
                <button class="product_card_button" data-id="${product.id}">
                    Добавить в корзину
                </button>
            </div>
        </article>
    `;
}


function renderWatches() {
    const watchesContainer = document.getElementById('products_container');
    watchesContainer.innerHTML = '';
    
    watches.forEach(watch => {
        const productCardHTML = createProductCard(watch);
        watchesContainer.innerHTML += productCardHTML;
    });

    addProductEventListeners();
}


function addProductEventListeners() {
    const addToCartButtons = document.querySelectorAll('.product_card_button');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}


document.addEventListener('DOMContentLoaded', function() {
    loadCartFromStorage();
    renderWatches();

    const cartButton = document.querySelector('.cart_info_button');
    if (cartButton) {
        cartButton.addEventListener('click', openCartModal);
    }
    
    const modalClose = document.getElementById('modal_close');
    if (modalClose) {
        modalClose.addEventListener('click', closeCartModal);
    }
    
    setupCheckoutButton();

    const modal = document.getElementById('cart_modal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeCartModal();
            }
        });
    }

});
