/* main.js */
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Sticky Header Shrink
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if(question) {
            question.addEventListener('click', () => {
                // Close others
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                // Toggle current
                item.classList.toggle('active');
            });
        }
    });

    // Cart Logic
    const cartIcon = document.getElementById('cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartClose = document.getElementById('cart-close');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const qtyInput = document.getElementById('qty-input');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartBadge = document.getElementById('cart-badge');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cart = [];
    const productPrice = 45.00;

    // Toggle Cart
    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
    }
    function closeCart() {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
    }
    if (cartIcon) cartIcon.addEventListener('click', (e) => { e.preventDefault(); openCart(); });
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Quantity Selector
    if (qtyMinus && qtyPlus && qtyInput) {
        qtyMinus.addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val > 1) qtyInput.value = val - 1;
        });
        qtyPlus.addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val < 10) qtyInput.value = val + 1;
        });
    }

    // Add to Cart
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const qty = parseInt(qtyInput.value);
            addToCart(qty);
            openCart();
        });
    }

    function addToCart(qty) {
        // Check if item exists
        let existing = cart.find(item => item.id === 1);
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({ id: 1, name: 'Keshsanjivani Hair Oil', price: productPrice, qty: qty, img: 'assets/hero_bottle.png' });
        }
        updateCartUI();
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    }

    window.removeFromCart = removeFromCart; // global access for inline onclick

    function updateCartUI() {
        // Update Badge
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalItems;
        
        // Update Items list
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is currently empty.</div>';
            cartTotalPrice.textContent = '$0.00';
            return;
        }

        let html = '';
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.qty;
            html += `
                <div class="cart-item">
                    <div class="cart-item-img">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-actions">
                            <span>Qty: ${item.qty}</span>
                            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                        </div>
                    </div>
                </div>
            `;
        });
        cartItemsContainer.innerHTML = html;
        cartTotalPrice.textContent = '$' + total.toFixed(2);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if(cart.length > 0) {
                alert('Checkout functionality would proceed here! Total: ' + cartTotalPrice.textContent);
            } else {
                alert('Your cart is empty!');
            }
        });
    }

    // Canvas Scroll Animation Hero
    const canvas = document.getElementById('scroll-canvas');
    const context = canvas ? canvas.getContext('2d') : null;
    const overlay = document.querySelector('.overlay-text');
    const scrollContainer = document.getElementById('scroll-container');

    if (canvas && context && scrollContainer) {
        // Resize canvas to fill the window
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();

        const frameCount = 300;
        const currentFrame = index => `assets/work/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;
        const images = [];

        // Preload all frames
        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            images.push(img);
            img.onload = () => {
                if (i === 0) drawCanvas(images[0]);
            };
        }

        function drawCanvas(img) {
            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;
            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let drawX = 0;
            let drawY = 0;

            if (canvasRatio > imgRatio) {
                drawHeight = canvas.width / imgRatio;
                drawY = (canvas.height - drawHeight) / 2;
            } else {
                drawWidth = canvas.height * imgRatio;
                drawX = (canvas.width - drawWidth) / 2;
            }

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        }

        window.addEventListener('resize', () => {
            resizeCanvas();
            renderCurrentFrame();
        });

        function renderCurrentFrame() {
            // Calculate scroll relative to the scrollContainer
            const containerTop = scrollContainer.offsetTop;
            const containerHeight = scrollContainer.scrollHeight;
            const maxScrollTop = containerHeight - window.innerHeight;
            
            // Get scroll position inside the container
            let scrollTop = window.scrollY - containerTop;
            
            // Clamp scroll top between 0 and maxScrollTop
            scrollTop = Math.max(0, Math.min(scrollTop, maxScrollTop));
            
            let scrollFraction = scrollTop / maxScrollTop;
            if (isNaN(scrollFraction)) scrollFraction = 0;
            
            const frameIndex = Math.min(frameCount - 1, Math.floor(scrollFraction * frameCount));
            
            if (images[frameIndex] && images[frameIndex].complete) {
                requestAnimationFrame(() => drawCanvas(images[frameIndex]));
            }
        }

        window.addEventListener('scroll', () => {
            renderCurrentFrame();
            
            if (window.scrollY > scrollContainer.offsetTop + 50) {
                if (overlay) overlay.style.opacity = '0';
            } else {
                if (overlay) overlay.style.opacity = '1';
            }
        });
    }

});
