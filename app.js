// 1. Target DOM Layout Elements
const navbar = document.getElementById('navbar');
const priceToggle = document.getElementById('price-toggle');
const priceAmounts = document.querySelectorAll('.price-amount');
const joinForm = document.getElementById('join-form');

// 2. Sticky Navbar Scrolling Behavior Handler
window.addEventListener('scroll', () => {
    // If the user scrolls down more than 50 pixels, inject the custom '.scrolled' background utility class
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. Dynamic Calculation Price Toggle Event
priceToggle.addEventListener('change', () => {
    priceAmounts.forEach(priceSpan => {
        // Retrieve values instantly from custom HTML data attributes
        const monthlyPrice = priceSpan.getAttribute('data-monthly');
        const annualPrice = priceSpan.getAttribute('data-annual');
        
        if (priceToggle.checked) {
            // Display annual subscription value
            priceSpan.innerText = annualPrice;
        } else {
            // Revert back to monthly subscription baseline value
            priceSpan.innerText = monthlyPrice;
        }
    });
});

// 4. Basic Event Form Validation interceptor
joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your interest! A membership specialist will contact you shortly.');
    joinForm.reset();
});