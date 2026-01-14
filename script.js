
// Product Data - Prices and Cart functionality removed
const products = [
    {
        id: 1,
        name: "Classic Red",
        description: "Timeless elegance for every occasion",
        image: "images/classic_red.jpg",
        sizes: ["S", "M", "L"]
    },
    {
        id: 2,
        name: "French Style",
        description: "Office-ready sophistication",
        image: "images/french_style.avif",
        sizes: ["S", "M", "L"]
    },
    {
        id: 3,
        name: "Luxury Rhinestone",
        description: "Handmade luxury with premium stones",
        image: "images/luxury_nails.webp",
        sizes: ["S", "M", "L"]
    },
    {
        id: 4,
        name: "Glitter Gold",
        description: "Perfect for parties and special events",
        image: "images/glitter_gold.jpg",
        sizes: ["S", "M", "L"]
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();

    // Form submission
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
});

// Render Products
function renderProducts() {
    const productContainer = document.querySelector('.grid-cols-3') || document.querySelector('.grid');
    if (!productContainer) return;

    productContainer.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8";

    productContainer.innerHTML = products.map((product) => `
        <div class="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2 flex flex-col h-full">
            <div class="h-64 bg-pink-100 flex items-center justify-center">
                <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover">
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="text-xl font-semibold text-pink-700 mb-2">${product.name}</h3>
                <p class="text-gray-600 mb-6 flex-grow">${product.description}</p>
                <a href="#contact" class="w-full bg-pink-500 hover:bg-pink-600 text-white px-4 py-3 rounded-full text-center text-sm font-medium transition shadow-md">
                    Inquire via Message
                </a>
            </div>
        </div>
    `).join('');
}
