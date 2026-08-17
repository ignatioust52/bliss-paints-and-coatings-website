document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') ? '&times;' : '&#9776;';
        });
    }

    // Set active link in nav
    const currentPage = window.location.pathname.split("/").pop();
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(link => {
        if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.style.color = 'var(--bliss-pink)';
        }
    });

    // Paint Calculator Logic
    const calcBtn = document.getElementById('calculate-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const length = parseFloat(document.getElementById('room-length').value) || 0;
            const width = parseFloat(document.getElementById('room-width').value) || 0;
            const height = parseFloat(document.getElementById('room-height').value) || 0;
            const doors = parseInt(document.getElementById('num-doors').value) || 0;
            const windows = parseInt(document.getElementById('num-windows').value) || 0;

            // Calculate total wall area (perimeter * height)
            const perimeter = 2 * (length + width);
            let totalWallArea = perimeter * height;

            // Standard deductions (approximate sizes in sq meters)
            const doorArea = 2 * doors; // average door is ~2 sqm
            const windowArea = 1.5 * windows; // average window is ~1.5 sqm

            // Calculate paintable area
            let paintableArea = totalWallArea - (doorArea + windowArea);
            if (paintableArea < 0) paintableArea = 0;

            // Calculate Liters (Standard 12 sq meters per liter for 2 coats is roughly 6 sq meters per liter, let's say 12 sqm/liter per coat, so for 2 coats we divide by 6)
            // Let's use 1 liter covers 6 sqm (for 2 coats) as a conservative estimate.
            const litersNeeded = Math.ceil(paintableArea / 6);

            // Animate results
            animateValue("liters-result", parseInt(document.getElementById('liters-result').innerText), litersNeeded, 1000);
            document.getElementById('area-result').innerText = paintableArea.toFixed(1);
        });
    }
});

function animateValue(id, start, end, duration) {
    if (start === end) return;
    var range = end - start;
    var current = start;
    var increment = end > start? 1 : -1;
    var stepTime = Math.abs(Math.floor(duration / range));
    var obj = document.getElementById(id);
    var timer = setInterval(function() {
        current += increment;
        obj.innerHTML = current;
        if (current == end) {
            clearInterval(timer);
        }
    }, stepTime);
}
