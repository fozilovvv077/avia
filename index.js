// Til lug'ati
const translations = {
    uz: {
        brandTagline: "Premium Havo Yo'llari",
        heroTitle: "Dunyo eshiklarini Fozilov Avia bilan oching",
        heroSubtitle: "Istalgan davlatni tanlang, bayroq muhitini his eting va chiptani bir necha soniyada bron qiling",
        cart: "Savatcha",
        searchPlaceholder: "Qaysi davlatga uchmoqchisiz?",
        allRegions: "Barchasi",
        asia: "Osiyo",
        europe: "Yevropa",
        africa: "Afrika",
        americas: "Amerika",
        oceania: "Okeaniya",
        loading: "Fozilov Avia reyslari yuklanmoqda...",
        fromTashkent: "Fozilov Avia — Toshkentdan qulay reys",
        addToCart: "+ Savatchaga qo'shish",
        cartTitle: "Tanlangan chiptalar",
        emptyCart: "Savatchangiz hozircha bo'sh.",
        totalPrice: "Jami summa:",
        checkoutBtn: "Oformit qilish",
        formTitle: "Chiptani rasmiylashtirish",
        firstName: "Ismingiz",
        firstNamePh: "Masalan: Jasur",
        lastName: "Familiyangiz",
        lastNamePh: "Masalan: Karimov",
        passport: "Pasport seriyasi va raqami",
        passportPh: "Masalan: AA 1234567",
        flightDate: "Uchish sanasi",
        confirmBooking: "Tasdiqlash va bron qilish",
        successTitle: "Fozilov Avia — Chipta rasmiylashtirildi!",
        doneBtn: "Yopish",
        notFound: "Bunday yo'nalish topilmadi.",
        airline: "Aviakompaniya",
        passenger: "Yo'lovchi",
        destinations: "Yo'nalishlar",
        paidTotal: "To'lov summasi"
    },
    ru: {
        brandTagline: "Премиум Авиалинии",
        heroTitle: "Откройте двери мира вместе с Fozilov Avia",
        heroSubtitle: "Выберите любую страну, почувствуйте атмосферу флага и забронируйте билет за секунды",
        cart: "Корзина",
        searchPlaceholder: "В какую страну хотите полететь?",
        allRegions: "Все",
        asia: "Азия",
        europe: "Европа",
        africa: "Африка",
        americas: "Америка",
        oceania: "Океания",
        loading: "Загрузка рейсов Fozilov Avia...",
        fromTashkent: "Fozilov Avia — Удобный рейс из Ташкента",
        addToCart: "+ В корзину",
        cartTitle: "Выбранные билеты",
        emptyCart: "Ваша корзина пока пуста.",
        totalPrice: "Итого:",
        checkoutBtn: "Оформить",
        formTitle: "Оформление авиабилета",
        firstName: "Имя",
        firstNamePh: "Например: Иван",
        lastName: "Фамилия",
        lastNamePh: "Например: Иванов",
        passport: "Серия и номер паспорта",
        passportPh: "Например: AA 1234567",
        flightDate: "Дата вылета",
        confirmBooking: "Подтвердить бронирование",
        successTitle: "Fozilov Avia — Билет оформлен!",
        doneBtn: "Закрыть",
        notFound: "Направления не найдены.",
        airline: "Авиакомпания",
        passenger: "Пассажир",
        destinations: "Направления",
        paidTotal: "Сумма оплаты"
    },
    en: {
        brandTagline: "Premium Airlines",
        heroTitle: "Open the Doors to the World with Fozilov Avia",
        heroSubtitle: "Choose any country, experience its flag atmosphere, and book your flight in seconds",
        cart: "Cart",
        searchPlaceholder: "Where do you want to fly?",
        allRegions: "All",
        asia: "Asia",
        europe: "Europe",
        africa: "Africa",
        americas: "America",
        oceania: "Oceania",
        loading: "Loading Fozilov Avia flights...",
        fromTashkent: "Fozilov Avia — Direct / transit flight from Tashkent",
        addToCart: "+ Add to Cart",
        cartTitle: "Selected Tickets",
        emptyCart: "Your cart is currently empty.",
        totalPrice: "Total:",
        checkoutBtn: "Checkout",
        formTitle: "Ticket Checkout",
        firstName: "First Name",
        firstNamePh: "e.g. John",
        lastName: "Last Name",
        lastNamePh: "e.g. Doe",
        passport: "Passport Series & Number",
        passportPh: "e.g. AA 1234567",
        flightDate: "Departure Date",
        confirmBooking: "Confirm & Book",
        successTitle: "Fozilov Avia — Ticket Booked!",
        doneBtn: "Done",
        notFound: "No destinations found.",
        airline: "Airline",
        passenger: "Passenger",
        destinations: "Destinations",
        paidTotal: "Total Amount"
    }
};

// Zahira davlatlar
const fallbackCountries = [
    { cca2: "UZ", name: { common: "Uzbekistan" }, capital: ["Tashkent"], region: "Asia", basePriceUsd: 95 },
    { cca2: "TR", name: { common: "Turkey" }, capital: ["Ankara"], region: "Asia", basePriceUsd: 320 },
    { cca2: "AE", name: { common: "United Arab Emirates" }, capital: ["Abu Dhabi"], region: "Asia", basePriceUsd: 290 },
    { cca2: "RU", name: { common: "Russia" }, capital: ["Moscow"], region: "Europe", basePriceUsd: 240 },
    { cca2: "DE", name: { common: "Germany" }, capital: ["Berlin"], region: "Europe", basePriceUsd: 540 },
    { cca2: "GB", name: { common: "United Kingdom" }, capital: ["London"], region: "Europe", basePriceUsd: 620 },
    { cca2: "US", name: { common: "United States" }, capital: ["Washington, D.C."], region: "Americas", basePriceUsd: 980 },
    { cca2: "JP", name: { common: "Japan" }, capital: ["Tokyo"], region: "Asia", basePriceUsd: 780 },
    { cca2: "EG", name: { common: "Egypt" }, capital: ["Cairo"], region: "Africa", basePriceUsd: 410 },
    { cca2: "AU", name: { common: "Australia" }, capital: ["Canberra"], region: "Oceania", basePriceUsd: 1150 }
];

let allCountries = [];
let cart = [];
let currentLang = 'uz';
let currentRegion = 'all';
let searchQuery = '';

const countriesGrid = document.getElementById('countriesGrid');
const loader = document.getElementById('loader');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const langBtns = document.querySelectorAll('.lang-btn');
const dynamicBg = document.getElementById('dynamic-bg');
const logoBtn = document.getElementById('logoBtn');

const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartCountEl = document.getElementById('cartCount');
const cartTotalPriceEl = document.getElementById('cartTotalPrice');
const checkoutOpenBtn = document.getElementById('checkoutOpenBtn');

const checkoutModal = document.getElementById('checkoutModal');
const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
const checkoutFormWrapper = document.getElementById('checkoutFormWrapper');
const bookingForm = document.getElementById('bookingForm');
const checkoutSummaryText = document.getElementById('checkoutSummaryText');
const bookingSuccess = document.getElementById('bookingSuccess');
const ticketReceipt = document.getElementById('ticketReceipt');
const doneSuccessBtn = document.getElementById('doneSuccessBtn');
const flightDateInput = document.getElementById('flightDateInput');

const todayStr = new Date().toISOString().split('T')[0];
flightDateInput.min = todayStr;
flightDateInput.value = todayStr;

function generateStableUsdPrice(country) {
    if (country.basePriceUsd) return country.basePriceUsd;
    const regionBase = { 'Asia': 280, 'Europe': 520, 'Africa': 490, 'Americas': 890, 'Oceania': 1050 };
    const base = regionBase[country.region] || 450;
    const code = country.cca2 || 'XX';
    const hash = (code.charCodeAt(0) * 17 + (code.charCodeAt(1) || 65) * 13) % 240;
    return base + hash;
}

// Barcha tillarda narxni faqat dollarda ($) formatlash
function formatPrice(usdAmount) {
    const formattedNum = Math.round(usdAmount).toLocaleString('en-US');
    return `$${formattedNum}`;
}

function getFlagSources(country) {
    const codeLower = (country.cca2 || 'un').toLowerCase();
    const codeUpper = (country.cca2 || 'UN').toUpperCase();
    const primary = country.flags?.png || `https://flagcdn.com/w640/${codeLower}.png`;
    const backup1 = `https://flagcdn.com/w640/${codeLower}.png`;
    const backup2 = `https://flagsapi.com/${codeUpper}/flat/64.png`;
    const svgFallback = `data:image/svg+xml;utf8,` + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360">
            <rect width="100%" height="100%" fill="#1e3a8a"/>
            <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
                  fill="#ffffff" font-family="Arial" font-size="90" font-weight="bold">${codeUpper}</text>
        </svg>
    `);
    return { primary, backup1, backup2, svgFallback };
}

window.handleFlagError = function(img, backup1, backup2, svgFallback) {
    const step = img.dataset.step || '0';
    if (step === '0') {
        img.dataset.step = '1';
        img.src = backup1;
    } else if (step === '1') {
        img.dataset.step = '2';
        img.src = backup2;
    } else {
        img.onerror = null;
        img.src = svgFallback;
    }
};

function setBackgroundFlag(country) {
    const flags = getFlagSources(country);
    const img = new Image();
    img.onload = () => { dynamicBg.style.backgroundImage = `url('${flags.primary}')`; };
    img.onerror = () => { dynamicBg.style.backgroundImage = `url('${flags.backup1}')`; };
    img.src = flags.primary;
    dynamicBg.style.transform = 'scale(1.12)';
}

function getLocalizedCountryName(country) {
    try {
        const regionNames = new Intl.DisplayNames([currentLang], { type: 'region' });
        return regionNames.of(country.cca2) || country.name.common;
    } catch (e) {
        return country.name.common;
    }
}

async function fetchCountries() {
    try {
        const url = 'https://restcountries.com/v3.1/all?fields=name,cca2,flags,capital,region';
        const res = await fetch(url);
        if (!res.ok) throw new Error('API Error');
        const data = await res.json();
        allCountries = data
            .map(c => ({ ...c, basePriceUsd: generateStableUsdPrice(c) }))
            .sort((a, b) => a.name.common.localeCompare(b.name.common));
    } catch (error) {
        allCountries = fallbackCountries.sort((a, b) => a.name.common.localeCompare(b.name.common));
    } finally {
        loader.style.display = 'none';
        renderCountries();
    }
}

function renderCountries() {
    const t = translations[currentLang];
    countriesGrid.innerHTML = '';

    const filtered = allCountries.filter(country => {
        const matchesRegion = currentRegion === 'all' || country.region === currentRegion;
        const localName = getLocalizedCountryName(country).toLowerCase();
        const engName = country.name.common.toLowerCase();
        const q = searchQuery.toLowerCase();
        return matchesRegion && (localName.includes(q) || engName.includes(q));
    });

    if (filtered.length === 0) {
        countriesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 40px;">${t.notFound}</p>`;
        return;
    }

    filtered.forEach((country, index) => {
        const card = document.createElement('div');
        card.className = 'country-card glass';
        card.style.animationDelay = `${Math.min(index * 0.025, 0.5)}s`;

        const name = getLocalizedCountryName(country);
        const capital = country.capital ? country.capital[0] : '';
        const priceFormatted = formatPrice(country.basePriceUsd);
        const flags = getFlagSources(country);

        card.innerHTML = `
            <div class="card-flag-wrap">
                <img src="${flags.primary}" alt="${name}" class="card-flag"
                     onerror="handleFlagError(this, '${flags.backup1}', '${flags.backup2}', '${flags.svgFallback}')">
                <span class="price-tag">${priceFormatted}</span>
            </div>
            <div class="card-info">
                <h2>${name} ${capital ? `(${capital})` : ''}</h2>
                <p class="route-text">${t.fromTashkent}</p>
                <button class="add-cart-btn">${t.addToCart}</button>
            </div>
        `;

        card.querySelector('.card-flag-wrap').addEventListener('click', () => {
            setBackgroundFlag(country);
        });

        card.querySelector('.add-cart-btn').addEventListener('click', () => {
            setBackgroundFlag(country);
            addToCart(country);
        });

        countriesGrid.appendChild(card);
    });
}

function addToCart(country) {
    const existing = cart.find(item => item.cca2 === country.cca2);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            cca2: country.cca2,
            basePriceUsd: country.basePriceUsd,
            qty: 1,
            countryObj: country
        });
    }
    updateCartUI();
}

function changeQty(cca2, delta) {
    const idx = cart.findIndex(item => item.cca2 === cca2);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartUI();
}

function removeFromCart(cca2) {
    cart = cart.filter(item => item.cca2 !== cca2);
    updateCartUI();
}

function getCartTotalUsd() {
    return cart.reduce((sum, item) => sum + item.basePriceUsd * item.qty, 0);
}

function updateCartUI() {
    const t = translations[currentLang];
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color: var(--text-secondary); margin-top: 40px;">${t.emptyCart}</p>`;
        cartTotalPriceEl.textContent = formatPrice(0);
        checkoutOpenBtn.disabled = true;
        return;
    }

    checkoutOpenBtn.disabled = false;
    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const name = getLocalizedCountryName(item.countryObj);
        const flags = getFlagSources(item.countryObj);
        const itemTotal = formatPrice(item.basePriceUsd * item.qty);

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <img src="${flags.primary}" alt="${name}"
                 onerror="handleFlagError(this, '${flags.backup1}', '${flags.backup2}', '${flags.svgFallback}')">
            <div class="cart-item-details">
                <h4>${name}</h4>
                <small>${itemTotal}</small>
            </div>
            <div class="qty-controls">
                <button class="qty-btn minus-btn">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn plus-btn">+</button>
                <button class="remove-btn">&times;</button>
            </div>
        `;

        row.querySelector('.minus-btn').addEventListener('click', () => changeQty(item.cca2, -1));
        row.querySelector('.plus-btn').addEventListener('click', () => changeQty(item.cca2, 1));
        row.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.cca2));

        cartItemsContainer.appendChild(row);
    });

    cartTotalPriceEl.textContent = formatPrice(getCartTotalUsd());
}

function updateLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.placeholder = t[key];
    });

    renderCountries();
    updateCartUI();
}

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCountries();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentRegion = btn.getAttribute('data-region');
        renderCountries();
    });
});

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateLanguage(btn.getAttribute('data-lang'));
    });
});

cartOpenBtn.addEventListener('click', () => cartDrawer.classList.add('show'));
cartCloseBtn.addEventListener('click', () => cartDrawer.classList.remove('show'));
cartDrawer.addEventListener('click', (e) => {
    if (e.target === cartDrawer) cartDrawer.classList.remove('show');
});

checkoutOpenBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('show');
    checkoutFormWrapper.classList.remove('hidden');
    bookingSuccess.classList.add('hidden');

    const destNames = cart.map(i => `${getLocalizedCountryName(i.countryObj)} (x${i.qty})`).join(', ');
    checkoutSummaryText.textContent = `${destNames} — ${formatPrice(getCartTotalUsd())}`;

    checkoutModal.classList.add('show');
});

checkoutCloseBtn.addEventListener('click', () => checkoutModal.classList.remove('show'));

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = translations[currentLang];

    const firstName = document.getElementById('firstNameInput').value.trim();
    const lastName = document.getElementById('lastNameInput').value.trim();
    const passport = document.getElementById('passportInput').value.trim().toUpperCase();
    const flightDate = flightDateInput.value;

    const destList = cart.map(i => `${getLocalizedCountryName(i.countryObj)} (x${i.qty})`).join(', ');
    const totalFormatted = formatPrice(getCartTotalUsd());

    ticketReceipt.innerHTML = `
        <div><strong>${t.airline}:</strong> <span style="color: var(--gold-light); font-weight:700;">FOZILOV AVIA</span></div>
        <div><strong>${t.passenger}:</strong> ${firstName} ${lastName}</div>
        <div><strong>${t.passport}:</strong> ${passport}</div>
        <div><strong>${t.flightDate}:</strong> ${flightDate}</div>
        <div><strong>${t.destinations}:</strong> ${destList}</div>
        <div><strong>${t.paidTotal}:</strong> <span style="color: var(--gold-light); font-weight:700;">${totalFormatted}</span></div>
    `;

    checkoutFormWrapper.classList.add('hidden');
    bookingSuccess.classList.remove('hidden');

    cart = [];
    updateCartUI();
    bookingForm.reset();
    flightDateInput.value = todayStr;
});

doneSuccessBtn.addEventListener('click', () => {
    checkoutModal.classList.remove('show');
});

logoBtn.addEventListener('click', () => {
    dynamicBg.style.backgroundImage = 'none';
    searchInput.value = '';
    searchQuery = '';
    renderCountries();
});

fetchCountries();
updateCartUI();