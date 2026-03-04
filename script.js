
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }, 1500); 
    });

    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        setTimeout(() => {
            follower.style.left = e.clientX - 15 + 'px';
            follower.style.top = e.clientY - 15 + 'px';
        }, 50);
    });

    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(1.5)';
        follower.style.transform = 'scale(0.8)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
        follower.style.transform = 'scale(1)';
    });

    const magnetics = document.querySelectorAll('.magnetic');
    magnetics.forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const position = btn.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseout', function () {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const parallaxBg = document.querySelector('.hero-bg');
        if (parallaxBg) {
            parallaxBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    const products = [
        {
            id: 1,
            name: "Velvet Espresso",
            price: 45,
            image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2070&auto=format&fit=crop",
            rating: 5
        },
        {
            id: 2,
            name: "Gold Crema Cappuccino",
            price: 65,
            image: "https://images.unsplash.com/photo-1572442313554-3e3be30ca601?q=80&w=2070&auto=format&fit=crop",
            rating: 5
        },
        {
            id: 3,
            name: "Midnight Cold Brew",
            price: 55,
            image: "https://images.unsplash.com/photo-1517701604599-bb29b565094d?q=80&w=1974&auto=format&fit=crop",
            rating: 5
        },
        {
            id: 4,
            name: "Signature Roast Beans",
            price: 250,
            image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=2070&auto=format&fit=crop",
            rating: 5
        }
    ];

    const productContainer = document.getElementById('product-container');

    function renderProducts() {
        if (!productContainer) return;
        productContainer.innerHTML = products.map(product => `
            <div class="product-card reveal" data-id="${product.id}">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="rating">
                        ${'<i class="fas fa-star"></i>'.repeat(product.rating)}
                    </div>
                    <span class="price">${product.price} EGP</span>
                    <button class="btn btn-primary btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }

    renderProducts();

    let cart = JSON.parse(localStorage.getItem('karmala-cart')) || [];
    const cartCounter = document.getElementById('cart-counter');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    window.addToCart = (id) => {
        const product = products.find(p => p.id === id);
        const existing = cart.find(item => item.id === id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCart();
        animateCartIcon();
        toggleCart(true);
    };

    function updateCart() {
        localStorage.setItem('karmala-cart', JSON.stringify(cart));
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartCounter.innerText = totalItems;
        cartTotal.innerText = `${totalPrice} EGP`;

        if (totalItems > 0) {
            cartCounter.style.display = 'flex';
        } else {
            cartCounter.style.display = 'none';
        }

        renderCartItems();
    }

    function renderCartItems() {
        if (!cartItemsList) return;
        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>${item.quantity} x ${item.price} EGP</span>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})" style="background:none; border:none; color:var(--gold); margin-left:auto;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    window.removeFromCart = (id) => {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    };

    function animateCartIcon() {
        cartCounter.style.animation = 'none';
        cartCounter.offsetHeight; 
        cartCounter.style.animation = 'bounce 0.5s ease';
    }

    const cartBtn = document.querySelector('.cart-icon');
    const closeCartBtn = document.getElementById('close-cart');

    function toggleCart(show) {
        if (show) {
            cartSidebar.classList.add('open');
            cartOverlay.classList.add('show');
        } else {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('show');
        }
    }

    cartBtn.addEventListener('click', () => toggleCart(true));
    closeCartBtn.addEventListener('click', () => toggleCart(false));
    cartOverlay.addEventListener('click', () => toggleCart(false));

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    let isDarkMode = localStorage.getItem('karmala-theme') !== 'light';

    if (!isDarkMode) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            body.classList.add('dark-mode');
            body.classList.remove('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('karmala-theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('karmala-theme', 'light');
        }
    });

    const observerOptions = {
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-text').forEach(el => {
        revealObserver.observe(el);
    });

    const menuItems = {
        hot: [
            { name: "Espresso", price: "40 EGP", info: "Pure coffee concentrate" },
            { name: "Cortado", price: "50 EGP", info: "Equal parts espresso and warm milk" },
            { name: "Flat White", price: "60 EGP", info: "Microfoam over double shot" }
        ],
        iced: [
            { name: "Iced Latte", price: "65 EGP", info: "Chilled perfection" },
            { name: "Cold Brew", price: "55 EGP", info: "12-hour steeped luxury" },
            { name: "Tonic Espresso", price: "70 EGP", info: "Effervescent coffee delight" }
        ],
        signature: [
            { name: "Karmala Gold", price: "95 EGP", info: "Espresso with edible 24k gold leaf" },
            { name: "Desert Rose Latte", price: "85 EGP", info: "Rose infused milk and cardamom" }
        ]
    };

    const menuGrid = document.getElementById('menu-grid');
    const menuTabs = document.querySelectorAll('.menu-tab');

    function renderMenu(category) {
        if (!menuGrid) return;
        menuGrid.innerHTML = menuItems[category].map(item => `
            <div class="menu-item">
                <div class="menu-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.info}</p>
                </div>
                <div class="menu-item-price">${item.price}</div>
            </div>
        `).join('');
    }

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(tab.dataset.target);
        });
    });

    renderMenu('hot'); 

    updateCart();

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');

        if (navLinks.classList.contains('active')) {
            body.style.overflow = 'hidden';
            navLinks.style.display = 'flex'; 
        } else {
            body.style.overflow = 'auto';
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            body.style.overflow = 'auto';
        });
    });


    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.product-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            } else {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
            }
        });
    });
});
