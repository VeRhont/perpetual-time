function formatPrice(price) {
    return price.toLocaleString('ru-RU');
}


function createProductCard(product) {
    return `
        <article class="product-card" data-id="${product.id}">
            <div class="product-card_image">
                <img src="${product.image}" alt="${product.name}" class="product-card_img">
            </div>

            <div class="product-card_content">
                <h3 class="product-card_title">${product.name}</h3>
                <p class="product-card_price">${formatPrice(product.price)} ₽</p>
                
                <button class="product-card_button" data-id="${product.id}">
                    Добавить в корзину
                </button>
            </div>
        </article>
    `;
}


function renderProducts() {
    const productsContainer = document.getElementById('products-container');
    
    productsContainer.innerHTML = '';
    
    watches.forEach(watch => {
        const productCardHTML = createProductCard(watch);
        productsContainer.innerHTML += productCardHTML;
    });
}


document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    

});