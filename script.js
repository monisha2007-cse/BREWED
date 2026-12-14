
// =====================================
// BREWED — WEBSITE INTERACTIONS
// =====================================


// COFFEE MENU DATA

const coffees = [
    {
        name: "Velvet Latte",
        category: "Hot Coffee",
        price: "₹220",
        description: "Smooth espresso blended with silky steamed milk.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Midnight Espresso",
        category: "Espresso",
        price: "₹160",
        description: "Bold, intense and beautifully balanced coffee.",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Caramel Cloud",
        category: "Cold Coffee",
        price: "₹260",
        description: "Chilled coffee with creamy caramel sweetness.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Mocha Bliss",
        category: "Hot Coffee",
        price: "₹250",
        description: "Rich espresso meets smooth chocolate.",
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Classic Cappuccino",
        category: "Hot Coffee",
        price: "₹210",
        description: "A timeless combination of espresso and milk foam.",
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Iced Americano",
        category: "Cold Coffee",
        price: "₹190",
        description: "Refreshing chilled espresso with a clean finish.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Double Shot",
        category: "Espresso",
        price: "₹180",
        description: "A powerful double espresso for coffee lovers.",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Golden Matcha",
        category: "Non-Coffee",
        price: "₹240",
        description: "Earthy matcha with a delicate creamy finish.",
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Classic Hot Chocolate",
        category: "Non-Coffee",
        price: "₹230",
        description: "Comforting chocolate in every warm sip.",
        image: "https://images.unsplash.com/photo-1542990253-0b8be6c3c0d1?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Butter Croissant",
        category: "Bakery",
        price: "₹150",
        description: "Flaky, golden layers baked to perfection.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Chocolate Pastry",
        category: "Bakery",
        price: "₹180",
        description: "A rich chocolate treat for your coffee break.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"
    }
];


// MENU ELEMENTS

const menuGrid = document.getElementById("menuGrid");
const filterContainer = document.getElementById("menuFilters");

const categories = [
    "All",
    "Espresso",
    "Hot Coffee",
    "Cold Coffee",
    "Non-Coffee",
    "Bakery"
];


// CREATE FILTER BUTTONS

categories.forEach(category => {

    const button = document.createElement("button");

    button.className = "filter-btn";
    button.textContent = category;

    if (category === "All") {
        button.classList.add("active");
    }

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayCoffees(category);
    });

    filterContainer.appendChild(button);

});


// DISPLAY COFFEE CARDS

function displayCoffees(category = "All") {

    const filteredCoffees = category === "All"
        ? coffees
        : coffees.filter(coffee => coffee.category === category);

    menuGrid.innerHTML = "";

    filteredCoffees.forEach(coffee => {

        const card = document.createElement("article");

        card.className = "coffee-card";

        card.innerHTML = `
            <div class="coffee-card-image">
                <img
                    src="${coffee.image}"
                    alt="${coffee.name}"
                    loading="lazy"
                >
            </div>

            <div class="coffee-card-content">

                <p class="coffee-card-category">
                    ${coffee.category}
                </p>

                <div class="coffee-card-title-row">
                    <h3>${coffee.name}</h3>
                    <span class="coffee-price">${coffee.price}</span>
                </div>

                <p class="coffee-card-description">
                    ${coffee.description}
                </p>

                <button class="coffee-card-action">
                    Discover Coffee ↗
                </button>

            </div>
        `;

        const actionButton = card.querySelector(".coffee-card-action");

        actionButton.addEventListener("click", () => {

            actionButton.textContent = "A BREWED FAVOURITE ✓";

            setTimeout(() => {
                actionButton.textContent = "Discover Coffee ↗";
            }, 1800);

        });

        menuGrid.appendChild(card);

    });

}


// INITIAL MENU DISPLAY

displayCoffees();


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });

});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".story-layout, .craft-image, .craft-content, .gallery-item, .visit-info > div, .brew-detail"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


// FOOTER YEAR

const footerCopyright = document.querySelector(".footer-bottom span");

if (footerCopyright) {
    footerCopyright.textContent =
        `© ${new Date().getFullYear()} BREWED. ALL RIGHTS RESERVED.`;
}
