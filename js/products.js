const productsData = [
    {
        id: "p1",
        name: "Bliss Super Cover",
        slug: "bliss-super-cover",
        image: "assets/products/Bliss Super cover.png",
        description: "High quality cover paint with excellent opacity and a smooth finish.",
        category: "Interior"
    },
    {
        id: "p2",
        name: "Weather Guard",
        slug: "weather-guard",
        image: "assets/products/WEATHER GUARD.png",
        description: "Durable exterior paint offering superior protection against harsh weather.",
        category: "Exterior"
    },
    {
        id: "p3",
        name: "Vinyl Silk Paint",
        slug: "vinyl-silk-paint",
        image: "assets/products/VINYL SILK PAINT.png",
        description: "Premium silk finish paint, washable and perfect for high-traffic areas.",
        category: "Interior"
    },
    {
        id: "p4",
        name: "Bliss Undercoat",
        slug: "bliss-undercoat",
        image: "assets/products/BLISS  UNDERCOAT.png",
        description: "High-build undercoat for an excellent foundation on interior and exterior surfaces.",
        category: "Primer"
    },
    {
        id: "p5",
        name: "Bliss Vinyl Matt",
        slug: "bliss-vinyl-matt",
        image: "assets/products/BLISS VINYL MATT.png",
        description: "Rich, flat matt finish perfect for hiding surface imperfections.",
        category: "Interior"
    },
    {
        id: "p6",
        name: "Italian Stucco",
        slug: "italian-stucco",
        image: "assets/products/ITALIAN STUCCO.png",
        description: "Refined decorative finish with an ultra-smooth surface for a luxurious sense of depth.",
        category: "Decorative"
    }
];

function getStoredRating(productId) {
    const ratings = JSON.parse(localStorage.getItem('blissProductRatings')) || {};
    return ratings[productId] || 0;
}

function setStoredRating(productId, rating) {
    const ratings = JSON.parse(localStorage.getItem('blissProductRatings')) || {};
    ratings[productId] = rating;
    localStorage.setItem('blissProductRatings', JSON.stringify(ratings));
}

function generateStarsHTML(productId, currentRating) {
    let starsHtml = `<div class="star-rating" data-product-id="${productId}">`;
    for (let i = 1; i <= 5; i++) {
        const starClass = i <= currentRating ? 'filled' : 'empty';
        starsHtml += `<span class="star ${starClass}" data-rating="${i}">&#9733;</span>`;
    }
    starsHtml += `</div>`;
    return starsHtml;
}

function renderProducts(containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let displayProducts = productsData;
    if (limit) {
        displayProducts = productsData.slice(0, limit);
    }

    container.innerHTML = displayProducts.map(product => {
        const rating = getStoredRating(product.id);
        return `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/products/weather gaurd paint bucket - Smart Object Group.png'">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="text-muted" style="margin-bottom: 0.5rem; font-size: 0.9rem;">${product.description}</p>
                    <div class="product-rating">
                        ${generateStarsHTML(product.id, rating)}
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-primary btn-sm w-100" onclick="window.location.href='products.html?id=${product.id}'">View Product</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Attach Event Listeners to Stars
    const starContainers = container.querySelectorAll('.star-rating');
    starContainers.forEach(starContainer => {
        const stars = starContainer.querySelectorAll('.star');
        const productId = starContainer.dataset.productId;

        stars.forEach(star => {
            star.addEventListener('click', (e) => {
                const rating = parseInt(e.target.dataset.rating);
                setStoredRating(productId, rating);
                // Re-render this specific star block visually
                updateStarsVisual(starContainer, rating);
            });
            
            // Hover effects
            star.addEventListener('mouseover', (e) => {
                const hoverRating = parseInt(e.target.dataset.rating);
                updateStarsVisual(starContainer, hoverRating, true);
            });
            starContainer.addEventListener('mouseleave', () => {
                const currentRating = getStoredRating(productId);
                updateStarsVisual(starContainer, currentRating);
            });
        });
    });
}

function updateStarsVisual(container, rating, isHover = false) {
    const stars = container.querySelectorAll('.star');
    stars.forEach(star => {
        const starRating = parseInt(star.dataset.rating);
        if (starRating <= rating) {
            star.style.color = 'var(--bliss-yellow)';
            if (isHover) star.style.opacity = '0.7';
            else star.style.opacity = '1';
        } else {
            star.style.color = '#ccc';
            star.style.opacity = '1';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Inject extra CSS for stars dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .star-rating { font-size: 1.5rem; cursor: pointer; display: inline-block; }
        .star { color: #ccc; transition: color 0.2s, opacity 0.2s; }
        .star.filled { color: var(--bliss-yellow); }
        .btn-sm { padding: 0.4rem 0.8rem; font-size: 0.9rem; }
        .w-100 { width: 100%; display: block; }
    `;
    document.head.appendChild(style);

    // If on homepage, render limited products
    if (document.getElementById('featured-products')) {
        renderProducts('featured-products', 3);
    }
    
    // If on products page, render all
    if (document.getElementById('all-products')) {
        renderProducts('all-products');
    }
});
