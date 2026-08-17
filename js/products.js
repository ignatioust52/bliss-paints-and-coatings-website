const productsData = [
    {
        id: "p1",
        name: "Bliss Super Cover",
        slug: "bliss-super-cover",
        image: "assets/products/Bliss Super cover.png",
        description: "Maximum Coverage. Smooth Interior Finish.",
        category: "Interior",
        overview: "Bliss Super Cover is an economical interior paint designed for walls and ceilings. It provides a smooth decorative finish while offering a practical solution for projects where cost, coverage, and appearance are important considerations. The product incorporates ProCoat Technology, designed to support coverage and painting performance.",
        keyFeatures: [
            "ProCoat Technology",
            "Anti-Bacterial Protection",
            "Smooth Interior Finish",
            "Economical Solution"
        ],
        applications: ["Interior walls", "Ceilings", "Bedrooms", "Living rooms", "Offices", "Schools", "Shops", "Residential buildings", "Commercial interiors"],
        surfaces: "Plaster, Concrete, Previously painted surfaces",
        application: "Before painting, ensure the surface is properly prepared, clean, dry, and free from loose materials, dust, grease, and other contaminants. Apply using the recommended painting method and allow sufficient drying time between coats where required.",
        finish: "Smooth",
        sizes: ["20 Litres"],
        whyBliss: "If you need an economical interior coating that delivers attractive coverage and a smooth finish, Bliss Super Cover is designed for the job. More coverage. More value. More beautiful spaces."
    },
    {
        id: "p2",
        name: "Bliss Weather Guard",
        slug: "bliss-weather-guard",
        image: "assets/products/WEATHER GUARD.png",
        description: "Engineered to Endure.",
        category: "Exterior",
        overview: "Bliss Weather Guard is a superior-quality emulsion paint designed for exterior surfaces that need protection against challenging weather conditions. Exterior walls are constantly exposed to sunlight, rain, moisture, algae, mould, dust, and changing temperatures. Weather Guard is formulated to provide a tough and smooth protective coating that helps maintain the appearance and integrity of exterior surfaces.",
        keyFeatures: [
            "Weather Resistance",
            "Protection Against Moisture",
            "Algae & Mould Protection",
            "Smooth Finish",
            "Durable Exterior Coating"
        ],
        applications: ["Exterior walls", "Residential buildings", "Commercial buildings", "Schools", "Offices", "Hotels", "Institutional buildings", "Boundary walls", "Exterior masonry", "Concrete surfaces"],
        surfaces: "Masonry, Concrete, Plaster",
        application: "Before application, surfaces should be clean, dry, sound, and free from dust, dirt, loose paint, algae, mould, and other contaminants. Proper surface preparation is essential for achieving good adhesion and a durable finish.",
        finish: "Smooth Exterior",
        sizes: ["20 Litres", "4 Litres", "1 Litre"],
        whyBliss: "Choose Weather Guard when your priority is durable exterior protection combined with a smooth, attractive finish. Engineered to endure."
    },
    {
        id: "p3",
        name: "Bliss Vinyl Silk Paint",
        slug: "bliss-vinyl-silk-paint",
        image: "assets/products/VINYL SILK PAINT.png",
        description: "Premium Smoothness. Lasting Beauty.",
        category: "Interior",
        overview: "Bliss Vinyl Silk Paint is a premium co-polymer emulsion paint formulated to provide a smooth, washable, and long-lasting finish. It is an excellent choice for interior spaces where both appearance and easy maintenance matter. Its semi-gloss sheen gives walls a refined and attractive appearance while allowing surfaces to be cleaned more easily than conventional matt finishes.",
        keyFeatures: [
            "Smooth Semi-Gloss Finish",
            "Washable Surface",
            "Durable Protection",
            "Excellent for High-Traffic Areas",
            "Easy to Maintain"
        ],
        applications: ["Kitchens", "Bathrooms", "Corridors", "Hospitals", "Schools", "Offices", "Living rooms", "Commercial premises", "High-traffic interior spaces", "Residential interiors"],
        surfaces: "Plaster, Concrete, Previously painted surfaces",
        application: "The product can be applied using appropriate painting methods such as brush, roller, or airless spray. For the best result, surfaces should be properly prepared, clean, dry, and free from loose material, grease, dust, or other contaminants before application.",
        finish: "Semi-Gloss / Silk",
        sizes: ["20 Litres", "4 Litres", "1 Litre"],
        whyBliss: "If you are looking for an interior paint that combines smooth appearance, durability, washability, and easy maintenance, Bliss Vinyl Silk is a strong choice. Tough on stains. Smooth on style."
    },
    {
        id: "p4",
        name: "Bliss Undercoat (White)",
        slug: "bliss-undercoat",
        image: "assets/products/BLISS  UNDERCOAT.png",
        description: "A Solid Base for Lasting Beauty.",
        category: "Primer",
        overview: "Bliss Undercoat White is a high-quality semi-acrylic undercoat designed for use as a preparatory coating on suitable plaster and concrete surfaces before the application of decorative topcoats. Its white base helps create a uniform foundation for subsequent paint layers, supporting a cleaner and more consistent final appearance.",
        keyFeatures: [
            "White Base Coat",
            "Excellent Adhesion",
            "Improved Hiding Power",
            "Smooth Foundation",
            "Supports Long-Lasting Finishes"
        ],
        applications: ["New plaster", "Concrete surfaces", "Residential buildings", "Commercial buildings", "Schools", "Offices", "Renovation projects", "General construction projects"],
        surfaces: "Fresh plaster, Concrete surfaces, Interior & Exterior walls",
        application: "Apply to a properly prepared surface using the recommended application method. The surface should be clean, dry, sound, and free from dust, grease, loose particles, and other contaminants. Allow the undercoat to dry appropriately before applying the recommended finishing coat.",
        finish: "Matt Base",
        sizes: ["20 Litres", "4 Litres", "1 Litre"],
        whyBliss: "For projects where surface preparation, adhesion, and a quality final finish matter, Bliss Undercoat provides a dependable foundation. A solid base for lasting beauty."
    },
    {
        id: "p5",
        name: "Bliss Matt Paint",
        slug: "bliss-matt-paint",
        image: "assets/products/BLISS VINYL MATT.png",
        description: "Simple. Elegant. Beautifully Finished.",
        category: "Interior",
        overview: "Bliss Matt Paint is a smooth matt-finish paint designed to provide attractive coverage for interior and exterior surfaces where a low-sheen, understated appearance is desired. Its matt finish helps create a soft and elegant appearance by reducing reflected light from the painted surface. This makes it an excellent option for spaces where a calm, clean, and sophisticated look is preferred.",
        keyFeatures: [
            "Elegant Matt Finish",
            "Smooth Appearance",
            "Suitable for Interior & Exterior Surfaces",
            "Good Coverage",
            "Versatile Application"
        ],
        applications: ["Living rooms", "Bedrooms", "Offices", "Schools", "Commercial premises", "Residential buildings", "General interior surfaces", "Suitable exterior surfaces"],
        surfaces: "Plaster, Concrete, Previously painted surfaces",
        application: "For best results, prepare the surface properly before painting. Surfaces should be clean, dry, smooth, and free from loose materials and contaminants. The paint may be applied using brush, roller, or suitable spray equipment.",
        finish: "Matt",
        sizes: ["20 Litres"],
        whyBliss: "Choose Bliss Matt when you want a clean, understated finish that brings simplicity and elegance to your surfaces. Beautiful walls don't always need to shine."
    },
    {
        id: "p6",
        name: "Italian Stucco",
        slug: "italian-stucco",
        image: "assets/products/ITALIAN STUCCO.png",
        description: "Refined decorative finish with an ultra-smooth surface for a luxurious sense of depth.",
        category: "Decorative",
        overview: "Experience a refined decorative finish with an ultra-smooth surface. Italian Stucco can be burnished to achieve varying degrees of gloss, creating a luxurious sense of depth perfect for premium spaces.",
        keyFeatures: [
            "Luxurious High-Gloss Capability",
            "Ultra-Smooth Surface",
            "Deep, Rich Appearance",
            "Premium Decorative Finish"
        ],
        applications: ["Living rooms", "Master bedrooms", "Hallways", "Conference halls", "Premium commercial spaces"],
        surfaces: "Smooth prepared plaster, Interior feature walls",
        application: "Italian Stucco requires precise application techniques, typically applied with a trowel or spatula in multiple thin layers and burnished to achieve the desired level of gloss. Surface must be perfectly smooth and primed before application.",
        finish: "High-Gloss / Burnished Stucco",
        sizes: ["20 Litres", "4 Litres", "1 Litre"],
        whyBliss: "Experience the Bliss difference today with a decorative finish that brings a touch of Italian luxury right into your living space."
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
        .product-detail-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 3rem; align-items: start; }
        .product-features-list { list-style: none; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .product-features-list li { background: white; padding: 1rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: flex; align-items: center; font-weight: 500; }
        .product-features-list li::before { content: '✓'; color: var(--bliss-pink); margin-right: 0.5rem; font-weight: bold; }
        .size-pills { display: flex; gap: 1rem; margin-bottom: 2rem; }
        .size-pill { background: var(--bliss-light); padding: 0.5rem 1.5rem; border-radius: 20px; font-weight: 600; color: var(--primary-color); }
        @media (max-width: 768px) {
            .product-detail-layout { grid-template-columns: 1fr; gap: 2rem; }
            .product-features-list { grid-template-columns: 1fr; }
        }
    `;
    document.head.appendChild(style);

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId && document.getElementById('product-detail-container')) {
        // Show Product Detail View
        document.getElementById('all-products').style.display = 'none';
        renderProductDetail(productId);
    } else {
        // If on homepage, render limited products
        if (document.getElementById('featured-products')) {
            renderProducts('featured-products', 3);
        }
        
        // If on products page, render all
        if (document.getElementById('all-products')) {
            renderProducts('all-products');
        }
    }
});

function renderProductDetail(productId) {
    const container = document.getElementById('product-detail-container');
    const product = productsData.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = `<div class="text-center"><h2>Product not found.</h2><a href="products.html" class="btn btn-primary" style="margin-top: 1rem;">Go Back</a></div>`;
        container.style.display = 'block';
        return;
    }

    // Set Page Title
    document.title = `${product.name} | Bliss Paints & Coatings`;

    const featuresHtml = product.keyFeatures ? product.keyFeatures.map(f => `<li>${f}</li>`).join('') : '';
    const sizesHtml = product.sizes ? product.sizes.map(s => `<span class="size-pill">${s}</span>`).join('') : '';

    container.innerHTML = `
        <div style="margin-bottom: 2rem;">
            <a href="products.html" style="display: inline-flex; align-items: center; color: var(--text-muted); font-weight: 500;">
                <span style="font-size: 1.5rem; margin-right: 0.5rem;">&larr;</span> Go Back
            </a>
        </div>
        <div class="product-detail-layout">
            <div style="background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); text-align: center;">
                <img src="${product.image}" alt="${product.name}" style="max-width: 100%; height: auto;" onerror="this.src='assets/products/weather gaurd paint bucket - Smart Object Group.png'">
            </div>
            <div>
                <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem; color: var(--primary-color);">${product.name}</h1>
                <p style="font-size: 1.25rem; font-weight: 500; color: var(--bliss-pink); margin-bottom: 2rem;">${product.description}</p>
                
                <h3 style="color: var(--primary-color); border-bottom: 2px solid var(--bliss-light); padding-bottom: 0.5rem;">Overview</h3>
                <p style="margin-bottom: 2rem; color: #555;">${product.overview || 'Details coming soon.'}</p>
                
                <h3 style="color: var(--primary-color); border-bottom: 2px solid var(--bliss-light); padding-bottom: 0.5rem;">Key Features</h3>
                <ul class="product-features-list" style="margin-bottom: 2rem;">
                    ${featuresHtml}
                </ul>

                <h3 style="color: var(--primary-color); border-bottom: 2px solid var(--bliss-light); padding-bottom: 0.5rem;">Recommended Applications</h3>
                <p style="margin-bottom: 2rem; color: #555;">${product.applications ? product.applications.join(', ') : 'Various surfaces'}</p>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                    <div>
                        <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">Suitable Surfaces</h4>
                        <p style="color: #555;">${product.surfaces || 'Check technical data'}</p>
                    </div>
                    <div>
                        <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">Finish</h4>
                        <p style="color: #555;">${product.finish || 'Standard'}</p>
                    </div>
                </div>

                <h3 style="color: var(--primary-color); border-bottom: 2px solid var(--bliss-light); padding-bottom: 0.5rem;">Application</h3>
                <p style="margin-bottom: 2rem; color: #555;">${product.application || 'Prepare surface thoroughly before applying.'}</p>

                <h3 style="color: var(--primary-color); border-bottom: 2px solid var(--bliss-light); padding-bottom: 0.5rem;">Available Sizes</h3>
                <div class="size-pills">
                    ${sizesHtml}
                </div>

                <h3 style="color: var(--primary-color); border-bottom: 2px solid var(--bliss-light); padding-bottom: 0.5rem;">Why Choose Bliss?</h3>
                <p style="margin-bottom: 2rem; font-style: italic; color: #555;">${product.whyBliss || 'Quality you can trust.'}</p>

                <div style="background: var(--primary-color); padding: 2rem; border-radius: 8px; text-align: center; color: white; margin-bottom: 4rem;">
                    <h3 style="color: white; margin-bottom: 1rem;">Ready to transform your space?</h3>
                    <p style="margin-bottom: 1.5rem; color: var(--bliss-light);">Talk to the Bliss Paints & Coatings team for product recommendations, project requirements, and purchasing information.</p>
                    <a href="contact.html" class="btn btn-secondary">GET IN TOUCH</a>
                </div>
            </div>
        </div>
    `;
    container.style.display = 'block';
}

// Color Visualizer Logic
const colorPalette = [
    { name: 'Bliss Pink', hex: '#ec1470' },
    { name: 'Sunshine Yellow', hex: '#fedd16' },
    { name: 'Royal Gold', hex: '#e1be1d' },
    { name: 'Earthy Brown', hex: '#70572c' },
    { name: 'Vibrant Orange', hex: '#f68540' },
    { name: 'Soft Grey', hex: '#8c808e' },
    { name: 'Midnight Purple', hex: '#301a34' },
    { name: 'Ocean Blue', hex: '#0077b6' },
    { name: 'Mint Green', hex: '#98c1d9' },
    { name: 'Crimson Red', hex: '#d90429' },
    { name: 'Olive Green', hex: '#556b2f' },
    { name: 'Teal Depth', hex: '#008080' }
];

document.addEventListener('DOMContentLoaded', () => {
    const swatchGrid = document.getElementById('swatch-grid');
    const colorPreview = document.getElementById('color-preview');
    const previewColorName = document.getElementById('preview-color-name');
    const previewColorHex = document.getElementById('preview-color-hex');

    if (swatchGrid && colorPreview) {
        // Initialize swatches
        swatchGrid.innerHTML = colorPalette.map((color, index) => `
            <div class="color-swatch ${index === 0 ? 'active' : ''}" 
                 style="background-color: ${color.hex};"
                 data-name="${color.name}"
                 data-hex="${color.hex}">
            </div>
        `).join('');

        // Add click listeners to swatches
        const swatches = swatchGrid.querySelectorAll('.color-swatch');
        swatches.forEach(swatch => {
            swatch.addEventListener('click', function() {
                // Remove active class from all
                swatches.forEach(s => s.classList.remove('active'));
                
                // Add active class to clicked
                this.classList.add('active');
                
                // Update preview
                const newName = this.getAttribute('data-name');
                const newHex = this.getAttribute('data-hex');
                
                colorPreview.style.backgroundColor = newHex;
                
                // Slight animation for text
                previewColorName.style.opacity = 0;
                previewColorHex.style.opacity = 0;
                
                setTimeout(() => {
                    previewColorName.textContent = newName;
                    previewColorHex.textContent = newHex;
                    previewColorName.style.opacity = 1;
                    previewColorHex.style.opacity = 1;
                }, 200);
            });
        });
    }
});
