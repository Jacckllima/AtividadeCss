// Nara Beauty — Interatividade Premium (Vanilla JS)

// Dados Detalhados dos Produtos (usados para popular o modal dinamicamente)
const productsData = {
    "1": {
        id: "1",
        name: "Radiance Renewal Serum",
        price: 58.00,
        img: "img/card1.jpg",
        desc: "Um sérum concentrado e de textura ultra leve que hidrata profundamente e revitaliza a pele opaca, promovendo uma aparência radiante, uniforme e saudável. Sinta o rejuvenescimento celular diário a cada aplicação.",
        ingredients: "10% Niacinamida, Ácido Hialurônico Puro, Óleo de Rosa Mosqueta Orgânico prensado a frio, Extrato calmante de Raiz de Alcaçuz.",
        usage: "Aplique de 3 a 4 gotas sobre o rosto e pescoço perfeitamente limpos e secos, de manhã e à noite. Massageie suavemente com as pontas dos dedos até a absorção completa antes de passar o hidratante.",
        rating: "5.0 (48 avaliações)",
        stars: 5
    },
    "2": {
        id: "2",
        name: "HydroSilk Moisturizer",
        price: 42.00,
        img: "img/card2.jpg",
        desc: "Um creme facial luxuoso e de textura sedosa como o veludo que proporciona hidratação profunda e de longa duração. Nutre a pele profundamente, deixando-a incrivelmente macia, sedosa e perfeitamente equilibrada.",
        ingredients: "Complexo Multiceramidas, Esqualano Vegetal extraído da oliva, Extrato orgânico de Aloe Vera, Extrato antioxidante de Chá Verde.",
        usage: "Massageie suavemente uma quantidade equivalente a uma pérola no rosto e pescoço limpos após o uso do seu sérum favorito. Use diariamente, de manhã e à noite.",
        rating: "4.9 (35 avaliações)",
        stars: 5
    },
    "3": {
        id: "3",
        name: "Velvet Lip Nectar",
        price: 24.00,
        img: "img/card3.jpg",
        desc: "Um híbrido de óleo e bálsamo labial ultra nutritivo que proporciona um brilho sutil com um toque de cor natural enquanto retém a umidade para lábios carnudos, hidratados e macios o dia todo.",
        ingredients: "Óleo de Jojoba prensado a frio, Manteiga de Karité purificada, Vitamina E (Tocoferol), Extrato natural de Romã.",
        usage: "Aplique diretamente nos lábios limpos sempre que sentir necessidade de hidratação ou brilho. Pode ser usado individualmente ou sobre o seu batom favorito para um acabamento glossy.",
        rating: "4.8 (62 avaliações)",
        stars: 5
    },
    "4": {
        id: "4",
        name: "Botanic Cleanse Gel",
        price: 32.00,
        img: "img/card4.jpg",
        desc: "Um gel de limpeza facial espumante e suave que elimina com eficácia as impurezas diárias, o excesso de oleosidade e vestígios de maquiagem, mantendo intacta a barreira protetora natural da pele.",
        ingredients: "Extrato calmante de Camomila, Centella Asiática (Cica) cicatrizante, Extrato de Calêndula, Hidrolato puro de Lavanda.",
        usage: "Umedeça o rosto e pescoço com água morna. Massageie uma pequena porção do gel em movimentos circulares ascendentes até formar uma espuma leve. Enxágue abundantemente e seque com tapinhas suaves.",
        rating: "4.9 (29 avaliações)",
        stars: 5
    }
};

// Estado Global da Aplicação
let cart = [];
let currentModalProductId = null;
let currentModalQty = 1;

// Carregar carrinho do localStorage na inicialização
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('nara_beauty_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCartUI();
        } catch (e) {
            cart = [];
        }
    }
}

// Salvar carrinho no localStorage
function saveCartToStorage() {
    localStorage.setItem('nara_beauty_cart', JSON.stringify(cart));
}

// Inicializar Elementos DOM
document.addEventListener("DOMContentLoaded", () => {
    loadCartFromStorage();
    initHeaderScroll();
    initMobileMenu();
    initSmoothScroll();
    initCartDrawer();
    initProductModal();
    initNewsletterForm();
    initAddToCartButtons();
    initQuickViewButtons();
});

// 1. Controle do Header na Rolagem
function initHeaderScroll() {
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        updateActiveNavLink();
    });
}

// Atualiza o link ativo da navegação de acordo com a posição da página
function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll(".nav-link").forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${sectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}

// 2. Menu Hambúrguer Móvel
function initMobileMenu() {
    const hamburger = document.getElementById("hamburger-menu");
    const navMenu = document.getElementById("nav-menu");
    
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
        // Prevenir scroll do body quando o menu estiver aberto
        document.body.classList.toggle("no-scroll", navMenu.classList.contains("active"));
    });

    // Fechar menu ao clicar em qualquer link
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
            document.body.classList.remove("no-scroll");
        });
    });
}

// 3. Rolagem Suave (Smooth Scroll)
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 4. Lógica do Carrinho de Compras (Cart Drawer)
function initCartDrawer() {
    const cartToggle = document.getElementById("cart-toggle");
    const cartClose = document.getElementById("cart-close");
    const cartDrawer = document.getElementById("cart-drawer");
    const cartOverlay = document.getElementById("cart-overlay");
    const emptyShopBtn = document.getElementById("cart-empty-shop-btn");
    const checkoutBtn = document.getElementById("checkout-btn");

    function openCart() {
        cartDrawer.classList.add("active");
        cartOverlay.classList.add("active");
        cartDrawer.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    }

    function closeCart() {
        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");
        cartDrawer.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
    }

    cartToggle.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);
    
    if (emptyShopBtn) {
        emptyShopBtn.addEventListener("click", closeCart);
    }

    // Finalizar Compra
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Sua sacola está vazia. Adicione produtos para finalizar!", "info");
            return;
        }
        
        // Simulação de Checkout de Luxo
        checkoutBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processando...';
        checkoutBtn.disabled = true;
        
        setTimeout(() => {
            showToast("Compra finalizada com sucesso! Um e-mail de confirmação foi enviado.", "success");
            cart = [];
            saveCartToStorage();
            updateCartUI();
            closeCart();
            checkoutBtn.innerHTML = 'Finalizar Compra';
            checkoutBtn.disabled = false;
        }, 1800);
    });
}

// Inicializar botões de adicionar diretamente do card
function initAddToCartButtons() {
    document.querySelectorAll(".btn-add-to-cart").forEach(button => {
        button.addEventListener("click", (e) => {
            e.stopPropagation(); // Evitar abrir o modal ao clicar no botão de adicionar do card
            const card = button.closest(".product-card");
            const id = card.dataset.id;
            const name = card.dataset.name;
            const price = parseFloat(card.dataset.price);
            const img = card.dataset.img;
            
            addToCart(id, name, price, img, 1);
            
            // Animação temporária de clique no botão
            button.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado';
            button.classList.add("added");
            setTimeout(() => {
                button.innerHTML = 'Adicionar';
                button.classList.remove("added");
            }, 1500);
        });
    });
}

// 5. Adicionar Produto ao Carrinho
function addToCart(id, name, price, img, quantity = 1) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ id, name, price, img, quantity });
    }
    
    saveCartToStorage();
    updateCartUI();
    
    // Efeito de pulso no ícone do carrinho
    const cartToggle = document.getElementById("cart-toggle");
    cartToggle.classList.add("pulse");
    setTimeout(() => cartToggle.classList.remove("pulse"), 500);
    
    // Mostrar Toast de sucesso
    showToast(`${name} adicionado ao seu carrinho!`);
}

// Atualizar interface do carrinho
function updateCartUI() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartBadge = document.getElementById("cart-badge");
    const cartTotal = document.getElementById("cart-total");
    
    // Calcular quantidade total e subtotal
    let totalItems = 0;
    let subtotal = 0.00;
    
    cartItemsContainer.innerHTML = "";
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fa-solid fa-bag-shopping empty-icon"></i>
                <p>Sua sacola está vazia.</p>
                <a href="#bestsellers" class="btn-shop-now" id="cart-empty-shop-btn-dynamic">Comprar agora</a>
            </div>
        `;
        // Vincular clique do botão criado dinamicamente
        const dynShopBtn = document.getElementById("cart-empty-shop-btn-dynamic");
        if (dynShopBtn) {
            dynShopBtn.addEventListener("click", () => {
                document.getElementById("cart-drawer").classList.remove("active");
                document.getElementById("cart-overlay").classList.remove("active");
                document.body.classList.remove("no-scroll");
            });
        }
    } else {
        cart.forEach(item => {
            totalItems += item.quantity;
            subtotal += item.price * item.quantity;
            
            const cartItemHTML = `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                        <div class="item-qty-row">
                            <div class="qty-control">
                                <button type="button" class="btn-qty-minus" aria-label="Diminuir quantidade">&minus;</button>
                                <span class="qty-num">${item.quantity}</span>
                                <button type="button" class="btn-qty-plus" aria-label="Aumentar quantidade">&plus;</button>
                            </div>
                            <button type="button" class="btn-remove-item" aria-label="Remover item">Remover</button>
                        </div>
                    </div>
                </div>
            `;
            cartItemsContainer.insertAdjacentHTML("beforeend", cartItemHTML);
        });
        
        // Vincular ações dos itens do carrinho
        bindCartItemsEvents();
    }
    
    // Atualizar os badges e preços
    cartBadge.textContent = totalItems;
    cartTotal.textContent = `$${subtotal.toFixed(2)}`;
    
    // Adicionar animação de pop no badge do carrinho
    if (totalItems > 0) {
        cartBadge.classList.add("active");
    } else {
        cartBadge.classList.remove("active");
    }
}

// Vincular eventos de alterar quantidade e remover dentro da sacola
function bindCartItemsEvents() {
    document.querySelectorAll(".cart-item").forEach(itemElement => {
        const id = itemElement.dataset.id;
        
        // Botão de Menos
        itemElement.querySelector(".btn-qty-minus").addEventListener("click", () => {
            const item = cart.find(i => i.id === id);
            if (item) {
                if (item.quantity > 1) {
                    item.quantity--;
                } else {
                    cart = cart.filter(i => i.id !== id);
                }
                saveCartToStorage();
                updateCartUI();
            }
        });
        
        // Botão de Mais
        itemElement.querySelector(".btn-qty-plus").addEventListener("click", () => {
            const item = cart.find(i => i.id === id);
            if (item) {
                item.quantity++;
                saveCartToStorage();
                updateCartUI();
            }
        });
        
        // Botão de Remover
        itemElement.querySelector(".btn-remove-item").addEventListener("click", () => {
            cart = cart.filter(i => i.id !== id);
            saveCartToStorage();
            updateCartUI();
            showToast("Item removido do carrinho.", "info");
        });
    });
}

// 6. Lógica do Modal de Detalhes do Produto
function initProductModal() {
    const modal = document.getElementById("product-modal");
    const modalOverlay = document.getElementById("modal-overlay");
    const modalClose = document.getElementById("modal-close");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanes = document.querySelectorAll(".tab-pane");
    
    // Seletor de quantidade no modal
    const qtyMinus = document.getElementById("modal-qty-minus");
    const qtyPlus = document.getElementById("modal-qty-plus");
    const qtyVal = document.getElementById("modal-qty-val");
    const modalAddToCart = document.getElementById("modal-add-to-cart");

    function openModal(productId) {
        const product = productsData[productId];
        if (!product) return;

        currentModalProductId = productId;
        currentModalQty = 1;
        qtyVal.textContent = currentModalQty;

        // Preencher dados do modal
        document.getElementById("modal-img").src = product.img;
        document.getElementById("modal-img").alt = product.name;
        document.getElementById("modal-title").textContent = product.name;
        document.getElementById("modal-price").textContent = `$${product.price.toFixed(2)}`;
        document.getElementById("modal-desc").textContent = product.desc;
        document.getElementById("modal-ingredients").textContent = product.ingredients;
        document.getElementById("modal-usage").textContent = product.usage;
        
        // Estrelas dinâmicas
        const starsContainer = modal.querySelector(".stars");
        starsContainer.innerHTML = "";
        for (let i = 0; i < product.stars; i++) {
            starsContainer.innerHTML += '<i class="fa-solid fa-star"></i>';
        }
        modal.querySelector(".rating-text").textContent = product.rating;

        // Resetar para a primeira aba aberta
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabPanes.forEach(pane => pane.classList.remove("active"));
        tabButtons[0].classList.add("active");
        tabPanes[0].classList.add("active");

        // Mostrar o modal
        modal.classList.add("active");
        modalOverlay.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    }

    function closeModal() {
        modal.classList.remove("active");
        modalOverlay.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        currentModalProductId = null;
    }

    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", closeModal);

    // Controles de abas dentro do modal
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            tabPanes.forEach(p => p.classList.remove("active"));
            
            btn.classList.add("active");
            const paneId = btn.dataset.tab;
            document.getElementById(paneId).classList.add("active");
        });
    });

    // Seletor de quantidade no modal
    qtyMinus.addEventListener("click", () => {
        if (currentModalQty > 1) {
            currentModalQty--;
            qtyVal.textContent = currentModalQty;
        }
    });

    qtyPlus.addEventListener("click", () => {
        currentModalQty++;
        qtyVal.textContent = currentModalQty;
    });

    // Adicionar ao carrinho a partir do modal
    modalAddToCart.addEventListener("click", () => {
        if (currentModalProductId) {
            const product = productsData[currentModalProductId];
            addToCart(product.id, product.name, product.price, product.img, currentModalQty);
            closeModal();
            // Abrir gaveta de carrinho automaticamente para guiar a ação do usuário
            setTimeout(() => {
                document.getElementById("cart-drawer").classList.add("active");
                document.getElementById("cart-overlay").classList.add("active");
                document.body.classList.add("no-scroll");
            }, 300);
        }
    });

    window.openNaraModal = openModal; // Expor globalmente para cliques em elementos
}

// Associar clique em cards (Quick View)
function initQuickViewButtons() {
    document.querySelectorAll(".product-card").forEach(card => {
        const id = card.dataset.id;
        
        // Abre modal clicando no wrapper de imagem ou no título
        const triggerElements = card.querySelectorAll(".product-img-wrapper, h3");
        triggerElements.forEach(el => {
            el.addEventListener("click", () => {
                if (window.openNaraModal) {
                    window.openNaraModal(id);
                }
            });
        });
    });
}

// 7. Validação do formulário de Newsletter
function initNewsletterForm() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletter-email");
        const email = emailInput.value.trim();

        if (email) {
            // Efeito visual no botão de envio
            const submitBtn = form.querySelector(".btn-submit");
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Cadastrando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                showToast("Bem-vinda ao Clube VIP! Seu cupom de 15% OFF foi enviado ao seu e-mail.", "success");
                emailInput.value = "";
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1200);
        }
    });
}

// 8. Sistema de Toast Notifications Premium
function showToast(message, type = 'success') {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = '<i class="fa-solid fa-circle-check"></i>';
    if (type === 'info') {
        icon = '<i class="fa-solid fa-circle-info"></i>';
    } else if (type === 'warning') {
        icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
    }

    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" aria-label="Fechar notificação">&times;</button>
    `;

    container.appendChild(toast);

    // Fechar ao clicar no botão
    toast.querySelector(".toast-close").addEventListener("click", () => {
        removeToast(toast);
    });

    // Auto close após 4 segundos
    setTimeout(() => {
        if (toast.parentNode) {
            removeToast(toast);
        }
    }, 4000);
}

function removeToast(toast) {
    toast.classList.add("toast-leaving");
    toast.addEventListener("transitionend", () => {
        toast.remove();
    });
}
