/**
 * SHAQOO (شقوو) Premium Dessert Website JavaScript
 * Architecture: Clean, Event-Driven, High Performance (No framework)
 */

// --- 1. Structured Menu Database ---
const menuData = {
    zalabia: [
        {
            name: "كب زلابية (عسل أو سكر)",
            price: "20",
            desc: "كوب زلابية مقرمشة ولذيذة بسعر اقتصادي",
            image: "assets/hero_zalabia.png"
        },
        {
            name: "طبق زلابية S (عسل أو سكر)",
            price: "25",
            desc: "طبق صغير ومناسب للتحلية السريعة الساخنة",
            image: "assets/hero_zalabia.png"
        },
        {
            name: "طبق زلابية M (عسل أو سكر)",
            price: "45",
            desc: "طبق متوسط، مثالي للمشاركة الخفيفة ولحظات السعادة",
            image: "assets/hero_zalabia.png"
        },
        {
            name: "طبق زلابية L (عسل أو سكر)",
            price: "90",
            desc: "طبق عائلي كبير يرضي جميع الأذواق والعائلات",
            image: "assets/hero_zalabia.png"
        },
        {
            name: "طبق شقو سكانس",
            price: "30-100",
            desc: "طبق شقو سكانس الخاص الغني بخلطات الصوص والمزاج",
            image: "assets/hero_zalabia.png"
        }
    ],
    laghwasa: [
        {
            name: "كب لغوصة",
            price: "25",
            desc: "كوب غني بالصوصات اللذيذة والشوكولاتة المذابة الفاخرة",
            image: "assets/laghwasa.png"
        },
        {
            name: "لغوصة S",
            price: "25",
            desc: "حجم صغير غني باللذاذة والشوكولاتة للمزاج السريع",
            image: "assets/laghwasa.png"
        },
        {
            name: "لغوصة M",
            price: "30",
            desc: "حجم متوسط مثالي لعشاق الشوكولاتة المزدوجة والمكس",
            image: "assets/laghwasa.png"
        },
        {
            name: "لغوصة L",
            price: "49",
            desc: "حجم كبير يروي عطش السعادة والبهجة الحقيقية لشقوو",
            image: "assets/laghwasa.png"
        },
        {
            name: "لغوصة XL",
            price: "99",
            desc: "حجم سوبر مشكل بالبراونيز والمثلجات وقطع البسكويت",
            image: "assets/laghwasa.png"
        },
        {
            name: "لغوصة XXL (طبق شقو)",
            price: "130",
            desc: "طبق شقو الكبير الفاخر للغوصة الجماعية الاستثنائية",
            image: "assets/laghwasa.png"
        }
    ],
    sauces: [
        { name: "وايت شوكلت", class: "s-white-choco", icon: "fa-solid fa-droplet" },
        { name: "دارك شوكلت", class: "s-dark-choco", icon: "fa-solid fa-droplet" },
        { name: "نوتيلا", class: "s-nutella", icon: "fa-solid fa-cookie" },
        { name: "توكي فرولة", class: "s-strawberry", icon: "fa-solid fa-seedling" },
        { name: "كراميل", class: "s-caramel", icon: "fa-solid fa-droplet" },
        { name: "لوتس", class: "s-lotus", icon: "fa-solid fa-cookie-bite" },
        { name: "أوريو", class: "s-oreo", icon: "fa-solid fa-cookie" },
        { name: "بستاشيو", class: "s-pistachio", icon: "fa-solid fa-tree" },
        { name: "بلو بيلو", class: "s-blue-pillow", icon: "fa-solid fa-cookie" },
        { name: "سينابون", class: "s-cinnabon", icon: "fa-solid fa-bowl-food" },
        { name: "عسل", class: "s-honey", icon: "fa-solid fa-jar" },
        { name: "سكر", class: "s-sugar", icon: "fa-solid fa-cubes" }
    ],
    banana: [
        {
            name: "بنا نوتيلا",
            price: "25",
            desc: "أعواد موز طازجة مغطاة بنوتيلا بلجيكية غنية ودافئة",
            image: "assets/banana_stick.png"
        },
        {
            name: "بنا دارك أو وايت",
            price: "20",
            desc: "شوكولاتة داكنة أو بيضاء فاخرة تغلف الموز اللذيذ",
            image: "assets/banana_stick.png"
        },
        {
            name: "بنا بستاشيو",
            price: "30",
            desc: "صوص الفستق الفاخر مع حبات الموز المنعشة والمقرمشات",
            image: "assets/banana_stick.png"
        },
        {
            name: "بنا أوريو",
            price: "25",
            desc: "موز مغطى بالشوكولاتة مع قطع بسكويت أوريو المفروم",
            image: "assets/banana_stick.png"
        },
        {
            name: "بنا ميكس",
            price: "25",
            desc: "تشكيلة من صوصات شقو الفاخرة على أعواد الموز الطازج",
            image: "assets/banana_stick.png"
        }
    ],
    surprise: [
        {
            name: "وافل شقوو الفاخر",
            price: "45",
            desc: "وافل بلجيكي مقرمش ومزين بأفخر أنواع صوص النوتيلا والفاكهة",
            image: "assets/surprise.png"
        },
        {
            name: "كلاسيك دوناتس",
            price: "30",
            desc: "حلقات الدوناتس الهشة والمغطاة بجليد السكر الكلاسيكي",
            image: "assets/surprise.png"
        },
        {
            name: "ستافد دوناتس",
            price: "40",
            desc: "دوناتس محشية بكريم النوتيلا الغني أو زبدة اللوتس اللذيذة",
            image: "assets/surprise.png"
        }
    ]
};

// --- 2. Dynamic Menu Rendering ---
function renderMenu() {
    // 2.1 Render Zalabia
    const zalabiaGrid = document.getElementById("grid-zalabia");
    if (zalabiaGrid) {
        zalabiaGrid.innerHTML = menuData.zalabia.map(item => `
            <div class="menu-item-row animate-on-scroll">
                <div class="item-visual-area">
                    <div class="item-thumb-wrapper">
                        <img src="${item.image}" alt="${item.name}" loading="lazy">
                    </div>
                    <div class="item-details">
                        <h4 class="item-name">${item.name}</h4>
                        <span class="item-sub-desc">${item.desc}</span>
                    </div>
                </div>
                <div class="item-price-badge">
                    <span class="price-val">${item.price}</span>
                    <span class="price-unit">ج.م</span>
                </div>
            </div>
        `).join('');
    }

    // 2.2 Render Laghwasa
    const laghwasaGrid = document.getElementById("grid-laghwasa");
    if (laghwasaGrid) {
        laghwasaGrid.innerHTML = menuData.laghwasa.map(item => `
            <div class="menu-item-row animate-on-scroll">
                <div class="item-visual-area">
                    <div class="item-thumb-wrapper">
                        <img src="${item.image}" alt="${item.name}" loading="lazy">
                    </div>
                    <div class="item-details">
                        <h4 class="item-name">${item.name}</h4>
                        <span class="item-sub-desc">${item.desc}</span>
                    </div>
                </div>
                <div class="item-price-badge">
                    <span class="price-val">${item.price}</span>
                    <span class="price-unit">ج.م</span>
                </div>
            </div>
        `).join('');
    }

    // 2.3 Render Sauces
    const saucesGrid = document.getElementById("grid-sauces");
    if (saucesGrid) {
        saucesGrid.innerHTML = menuData.sauces.map(sauce => `
            <div class="sauce-chip-card animate-on-scroll">
                <div class="sauce-icon-area ${sauce.class}">
                    <i class="${sauce.icon}"></i>
                </div>
                <span class="sauce-name">${sauce.name}</span>
            </div>
        `).join('');
    }

    // 2.4 Render Banana Stick
    const bananaGrid = document.getElementById("grid-banana");
    if (bananaGrid) {
        bananaGrid.innerHTML = menuData.banana.map(item => `
            <div class="menu-item-row animate-on-scroll">
                <div class="item-visual-area">
                    <div class="item-thumb-wrapper">
                        <img src="${item.image}" alt="${item.name}" loading="lazy">
                    </div>
                    <div class="item-details">
                        <h4 class="item-name">${item.name}</h4>
                        <span class="item-sub-desc">${item.desc}</span>
                    </div>
                </div>
                <div class="item-price-badge">
                    <span class="price-val">${item.price}</span>
                    <span class="price-unit">ج.م</span>
                </div>
            </div>
        `).join('');
    }

    // 2.5 Render Surprise
    const surpriseGrid = document.getElementById("grid-surprise");
    if (surpriseGrid) {
        surpriseGrid.innerHTML = menuData.surprise.map(item => `
            <div class="menu-item-row animate-on-scroll">
                <div class="item-visual-area">
                    <div class="item-thumb-wrapper">
                        <img src="${item.image}" alt="${item.name}" loading="lazy">
                    </div>
                    <div class="item-details">
                        <h4 class="item-name">${item.name}</h4>
                        <span class="item-sub-desc">${item.desc}</span>
                    </div>
                </div>
                <div class="item-price-badge">
                    <span class="price-val">${item.price}</span>
                    <span class="price-unit">ج.م</span>
                </div>
            </div>
        `).join('');
    }
}

// --- 3. Sticky Navbar & Header State ---
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// --- 4. Mobile Navigation Menu Toggle ---
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("open");
        menuToggle.classList.toggle("open");
    });
    
    // Close navbar when clicking any link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("open");
            menuToggle.classList.remove("open");
        });
    });
}

// --- 5. Active Link Highlighting on Scroll ---
const sections = document.querySelectorAll("section[id], header[id]");
const navLinksArray = Array.from(navLinks);

const activeObserverOptions = {
    root: null,
    rootMargin: "-25% 0px -65% 0px", // Focus window in middle of viewport
    threshold: 0
};

const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinksArray.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${id}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}, activeObserverOptions);

sections.forEach(section => activeObserver.observe(section));

// --- 6. Scroll Reveal Animations (Intersection Observer) ---
const revealObserverOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.05
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target); // Stop observing after anim triggers
        }
    });
}, revealObserverOptions);

function setupRevealElements() {
    // Collect all elements with class or dynamically added ones
    const revealElements = document.querySelectorAll(".animate-on-scroll, .offer-card, .delivery-card, .branch-card");
    revealElements.forEach(el => revealObserver.observe(el));
}

// --- 7. Back To Top & Floating Controls ---
const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// --- 8. Initialize Website ---
document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    // Delay slightly to ensure elements are rendered before setting up reveal animations
    setTimeout(() => {
        setupRevealElements();
    }, 100);
});
