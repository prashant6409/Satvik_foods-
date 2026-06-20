// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Exit Intent Popup
let popupShown = false;

function showExitPopup() {
    if (!popupShown) {
        const popup = document.getElementById('exitPopup');
        if (popup) {
            popup.classList.add('show');
            popupShown = true;
            localStorage.setItem('popupShown', 'true');
        }
    }
}

function hideExitPopup() {
    const popup = document.getElementById('exitPopup');
    if (popup) {
        popup.classList.remove('show');
    }
}

// Check if popup was already shown
window.addEventListener('load', () => {
    if (!localStorage.getItem('popupShown')) {
        // Show popup after 10 seconds
        setTimeout(showExitPopup, 10000);
    }
});

// Close popup when clicking the close button
const popupClose = document.getElementById('popupClose');
if (popupClose) {
    popupClose.addEventListener('click', hideExitPopup);
}

// Show popup on mouse leave
document.addEventListener('mouseleave', () => {
    if (window.scrollY < 500) {
        showExitPopup();
    }
});

// Close popup when clicking outside
const popup = document.getElementById('exitPopup');
if (popup) {
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            hideExitPopup();
        }
    });
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});

// WhatsApp Click Tracking
function trackWhatsAppClick(buttonText) {
    if (window.gtag) {
        gtag('event', 'whatsapp_click', {
            'button_text': buttonText
        });
    }
}

document.querySelectorAll('[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
        trackWhatsAppClick(link.textContent);
    });
});
