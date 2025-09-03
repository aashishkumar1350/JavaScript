document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { id: 1, name: "aashish", price: 6.77 },
        { id: 2, name: "Simran", price: 7.77 },
        { id: 3, name: "Bhumika", price: 8.77 },
        { id: 4, name: "Mayank", price: 9.77 }
    ];

    const cart = [];

    const productList = document.querySelector('.product-list');
    const cartItems = document.querySelector('.cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartTotal = document.getElementById('cart-total');
    const totalPrice = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Add each product to the product list
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');
        productDiv.innerHTML = `
            <span>${product.name} - $${product.price.toFixed(2)}</span>
            <button data-id="${product.id}" data-price="${product.price}" data-name="${product.name}">Add</button>
        `;
        productList.appendChild(productDiv); 
    });

    productList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const id = parseInt(e.target.dataset.id);
            const name = e.target.dataset.name;
            const price = parseFloat(e.target.dataset.price);

            cart.push({ id, name, price });
            renderCart();
        }
    });

    function renderCart() {
        // Clear existing items  
        cartItems.innerHTML = '';

        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            cartTotal.classList.add('hidden');
        } else {
            emptyCart.style.display = 'none';
            cartTotal.classList.remove('hidden');

            let total = 0;

            cart.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.textContent = `${item.name} - $${item.price.toFixed(2)}`;
                cartItems.appendChild(itemDiv);
                total += item.price;
            });

            totalPrice.textContent = `$${total.toFixed(2)}`;
        }
    }

    checkoutBtn.addEventListener('click', () => {
        alert('Checkout complete!');
        cart.length = 0; // Clear cart
        renderCart();
    });

    renderCart(); // Initial call
});
 
         