// 1. TILLAR BAZASI
const translations = {
    uz: {
        nav_home: "Bosh sahifa",
        nav_catalog: "Katalog",
        nav_contact: "Aloqa",
        typing_phrases: [
            "Kelajak texnologiyalari bir joyda",
            "Biznesingiz uchun raqamli yechimlar",
            "Sifatli va tezkor xizmatlar"
        ],
        hero_desc: "Biznesingizni yangi bosqichga olib chiqish uchun zamonaviy raqamli yechimlar.",
        hero_btn: "Boshlash",
        cat_title: "Mahsulotlar va Xizmatlar Katalogi",
        search_ph: "Qidirish...",
        add_to_cart: "Savatga qo'shish",
        cart_title: "Sizning savatingiz",
        total_label: "Jami",
        checkout_btn: "Buyurtma berish",
        empty_cart: "Savat hozircha bo'sh",
        order_success: "Buyurtmangiz qabul qilindi! Tez orada bog'lanamiz.",
        cont_title: "Biz bilan bog'laning",
        name_ph: "Ismingiz",
        email_ph: "Elektron pochtangiz",
        msg_ph: "Xabaringizni yozing...",
        send_btn: "Yuborish",
        price_label: "Narxi",
        footer_text: "© 2026 MEGASITE. Barcha huquqlar himoyalangan.",
        form_success: "Rahmat, {name}! Xabaringiz muvaffaqiyatli yuborildi."
    },
    ru: {
        nav_home: "Главная",
        nav_catalog: "Каталог",
        nav_contact: "Контакты",
        typing_phrases: [
            "Технологии будущего в одном месте",
            "Цифровые решения для бизнеса",
            "Качественные и быстрые услуги"
        ],
        hero_desc: "Современные цифровые решения для вывода вашего бизнеса на новый уровень.",
        hero_btn: "Начать",
        cat_title: "Каталог товаров и услуг",
        search_ph: "Поиск...",
        add_to_cart: "В корзину",
        cart_title: "Ваша корзина",
        total_label: "Итого",
        checkout_btn: "Оформить заказ",
        empty_cart: "Корзина пока пуста",
        order_success: "Ваш заказ принят! Мы скоро свяжемся с вами.",
        cont_title: "Свяжитесь с нами",
        name_ph: "Ваше имя",
        email_ph: "Ваш электронный адрес",
        msg_ph: "Напишите ваше сообщение...",
        send_btn: "Отправить",
        price_label: "Цена",
        footer_text: "© 2026 MEGASITE. Все права защищены.",
        form_success: "Спасибо, {name}! Ваше сообщение успешно отправлено."
    }
};

// 2. KATALOG MA'LUMOTLARI
const catalogData = [
    {
        id: 1,
        uz: { title: "Veb-dasturlash", desc: "Zamonaviy veb-saytlar yaratish.", fullDesc: "Korporativ saytlar, internet-do'konlar va murakkab veb-portallarni noldan yaratish va ishga tushirish." },
        ru: { title: "Веб-разработка", desc: "Создание современных сайтов.", fullDesc: "Создание и запуск корпоративных сайтов, интернет-магазинов и сложных веб-порталов с нуля." },
        price: 500
    },
    {
        id: 2,
        uz: { title: "Mobil ilovalar", desc: "Android va iOS ilovalar.", fullDesc: "Har ikkala platformada tez va barqaror ishlovchi mobil ilovalarni loyihalash va dasturlash." },
        ru: { title: "Мобильные приложения", desc: "Приложения для Android и iOS.", fullDesc: "Проектирование и разработка быстрых и стабильных мобильных приложений для обеих платформ." },
        price: 800
    },
    {
        id: 3,
        uz: { title: "SEO optimizatsiya", desc: "Google qidiruvida topga chiqish.", fullDesc: "Saytingizni ichki va tashqi optimizatsiya qilish orqali qidiruv tizimlarida birinchi o'rinlarga olib chiqish." },
        ru: { title: "SEO оптимизация", desc: "Вывод в топ поиска Google.", fullDesc: "Вывод вашего сайта на первые позиции в поисковых системах за счет внутренней и внешней оптимизации." },
        price: 200
    },
    {
        id: 4,
        uz: { title: "UI/UX Dizayn", desc: "Qulay va chiroyli interfeyslar.", fullDesc: "Foydalanuvchilar tajribasini o'rgangan holda zamonaviy va tushunarli dizayn maketlarini tayyorlash." },
        ru: { title: "UI/UX Дизайн", desc: "Удобные и красивые интерфейсы.", fullDesc: "Подготовка современных и понятных дизайн-макетов на основе изучения пользовательского опыта." },
        price: 300
    },
    {
        id: 5,
        uz: { title: "Kiberxavfsizlik", desc: "Ma'lumotlarni himoyalash.", fullDesc: "Server va veb-tizimlarni zaifliklarga tekshirish hamda tashqi hujumlardan to'liq himoyalash." },
        ru: { title: "Кибербезопасность", desc: "Защита ваших данных.", fullDesc: "Проверка серверов и веб-систем на уязвимости, а также полная защита от внешних атак." },
        price: 450
    },
    {
        id: 6,
        uz: { title: "SMM va Marketing", desc: "Ijtimoiy tarmoqlarda rivojlanish.", fullDesc: "Instagram, Telegram va Facebook tarmoqlarida brendingizni tanitish va mijozlar oqimini oshirish." },
        ru: { title: "SMM и Маркетинг", desc: "Продвижение в соцсетях.", fullDesc: "Продвижение вашего бренда и увеличение потока клиентов в Instagram, Telegram и Facebook." },
        price: 250
    }
];

let currentLang = 'uz';
let cart = [];
// 3. YOZUV MASHINKASI (TYPING) ANIMATSIYASI
const typingElement = document.getElementById('typing-text');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const phrases = translations[currentLang].typing_phrases;
    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex++;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}
typeEffect();

// 4. KATALOGNI CHIQARISH
const itemsGrid = document.getElementById('itemsGrid');
const searchInput = document.getElementById('searchInput');

function renderItems(items) {
    itemsGrid.innerHTML = '';
    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div>
                <h3>${item[currentLang].title}</h3>
                <p>${item[currentLang].desc}</p>
            </div>
            <div>
                <p style="margin-top:15px; font-weight:bold;">${translations[currentLang].price_label}: $${item.price}</p>
                <button class="btn add-btn">${translations[currentLang].add_to_cart}</button>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-btn')) {
                openModal(item);
            }
        });

        card.querySelector('.add-btn').addEventListener('click', () => {
            addToCart(item);
        });

        itemsGrid.appendChild(card);
        setTimeout(() => card.classList.add('show'), index * 100);
    });
}

// 5. MODAL OYNA LOGIKASI
const modal = document.getElementById('detail-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalAddBtn = document.getElementById('modal-add-btn');
let selectedModalItem = null;

function openModal(item) {
    selectedModalItem = item;
    document.getElementById('modal-title').textContent = item[currentLang].title;
    document.getElementById('modal-full-desc').textContent = item[currentLang].fullDesc;
    document.getElementById('modal-price').textContent = `${translations[currentLang].price_label}: $${item.price}`;
    modal.style.display = 'flex';
}

closeModalBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

modalAddBtn.addEventListener('click', () => {
    if (selectedModalItem) {
        addToCart(selectedModalItem);
        modal.style.display = 'none';
    }
});

// 6. SAVAT (KORZINKA) LOGIKASI
const cartSidebar = document.getElementById('cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

cartBtn.addEventListener('click', () => cartSidebar.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartSidebar.classList.remove('open'));

function addToCart(item) {
    cart.push(item);
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; opacity:0.7;">${translations[currentLang].empty_cart}</p>`;
        cartTotal.textContent = '0';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div>
                <strong>${item[currentLang].title}</strong>
                <p>$${item.price}</p>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">X</button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotal.textContent = total;
}

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length > 0) {
        alert(translations[currentLang].order_success);
        cart = [];
        updateCartUI();
        cartSidebar.classList.remove('open');
    }
});

// 7. TILNI O'ZGARTIRISH
const langToggle = document.getElementById('lang-toggle');

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'uz' ? 'ru' : 'uz';
    langToggle.textContent = currentLang === 'uz' ? 'RU' : 'UZ';
    charIndex = 0;
    isDeleting = false;

    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
    });

    document.querySelectorAll('[data-key-placeholder]').forEach(el => {
        const key = el.getAttribute('data-key-placeholder');
        if (translations[currentLang][key]) el.placeholder = translations[currentLang][key];
    });

    filterAndRender();
    updateCartUI();
});

// 8. QIDIRUV, SCROLL ANIMATSIYA, DARK MODE VA MOBIL MENYU
function filterAndRender() {
    const term = searchInput.value.toLowerCase();
    const filtered = catalogData.filter(item =>
        item[currentLang].title.toLowerCase().includes(term) ||
        item[currentLang].desc.toLowerCase().includes(term)
    );
    renderItems(filtered);
}
searchInput.addEventListener('input', filterAndRender);

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => scrollObserver.observe(el));

document.getElementById('theme-toggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    this.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

document.getElementById('mobile-menu').addEventListener('click', () => {
    document.querySelector('#nav-menu ul').classList.toggle('active');
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    document.getElementById('formStatus').textContent = translations[currentLang].form_success.replace('{name}', name);
    this.reset();
});

// Dastlabki yuklash
renderItems(catalogData);
updateCartUI();
