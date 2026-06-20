// Exit Intent Popup
document.addEventListener('DOMContentLoaded', function() {
    let exitPopupShown = false;

    // Show exit popup when user tries to leave
    document.addEventListener('mouseleave', function(event) {
        if (event.clientY <= 0 && !exitPopupShown) {
            showExitPopup();
            exitPopupShown = true;
            // Reset after 1 minute so it can show again
            setTimeout(() => {
                exitPopupShown = false;
            }, 60000);
        }
    });

    // Handle form submissions
    handleBulkOrderForm();
    handleDistributorForm();
});

function showExitPopup() {
    const popup = document.getElementById('exitPopup');
    popup.classList.add('show');
}

function closeExitPopup() {
    const popup = document.getElementById('exitPopup');
    popup.classList.remove('show');
}

// Handle Bulk Order Form
function handleBulkOrderForm() {
    const form = document.getElementById('bulkForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input, select, textarea');
            let message = 'Hi Satvik Bakers, ';
            
            // Get form values
            const name = inputs[0].value || 'Not provided';
            const email = inputs[1].value || 'Not provided';
            const phone = inputs[2].value || 'Not provided';
            const city = inputs[3].value || 'Not provided';
            const orderType = inputs[4].value || 'Not specified';
            const requirement = inputs[5].value || 'Not provided';
            
            message += `I am interested in bulk orders. Here are my details: Name: ${name}, Email: ${email}, Phone: ${phone}, City: ${city}, Order Type: ${orderType}, Requirement: ${requirement}`;
            
            const whatsappURL = `https://wa.me/917210996979?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank');
            
            // Reset form
            form.reset();
            alert('Thank you! Opening WhatsApp for you to send the details.');
        });
    }
}

// Handle Distributor Form
function handleDistributorForm() {
    const form = document.getElementById('distributorForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input, select');
            let message = 'Hi Satvik Bakers, ';
            
            // Get form values
            const name = inputs[0].value || 'Not provided';
            const phone = inputs[1].value || 'Not provided';
            const city = inputs[2].value || 'Not provided';
            const businessType = inputs[3].value || 'Not specified';
            const email = inputs[4].value || 'Not provided';
            
            message += `I am interested in becoming a distributor/partner. My details: Name: ${name}, Phone: ${phone}, City: ${city}, Business Type: ${businessType}, Email: ${email}`;
            
            const whatsappURL = `https://wa.me/917210996979?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank');
            
            // Reset form
            form.reset();
            alert('Thank you! Opening WhatsApp for partnership inquiry.');
        });
    }
}

// Smooth Scrolling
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

// Mobile Menu Toggle (if needed)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe product cards and feature items
document.querySelectorAll('.product-card, .feature-item, .hamper-card, .review-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(element);
});

// Track User Interactions for Analytics (optional)
function trackButtonClick(buttonText) {
    // This can be used for analytics tracking
    console.log('User clicked: ' + buttonText);
}

// Make buttons trackable
document.querySelectorAll('.btn-order').forEach(btn => {
    btn.addEventListener('click', function() {
        trackButtonClick(this.closest('.product-card').querySelector('h3').textContent);
    });
});

// Close exit popup when clicking outside
document.getElementById('exitPopup').addEventListener('click', function(e) {
    if (e.target === this) {
        closeExitPopup();
    }
});

// Prevent spam - Limit form submissions
const formSubmissionTimes = {};

function canSubmitForm(formId) {
    const now = Date.now();
    const lastSubmission = formSubmissionTimes[formId] || 0;
    
    if (now - lastSubmission < 5000) { // 5 seconds cooldown
        alert('Please wait a moment before submitting again.');
        return false;
    }
    
    formSubmissionTimes[formId] = now;
    return true;
}

// Add loading state to buttons
function addLoadingState(button) {
    const originalText = button.textContent;
    button.textContent = 'Sending...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}

// Update form submission handlers with loading state
const originalBulkSubmit = document.getElementById('bulkForm')?.onsubmit;
const originalDistributorSubmit = document.getElementById('distributorForm')?.onsubmit;

document.getElementById('bulkForm')?.addEventListener('submit', function(e) {
    if (canSubmitForm('bulkForm')) {
        const button = this.querySelector('button[type="submit"]');
        addLoadingState(button);
    }
});

document.getElementById('distributorForm')?.addEventListener('submit', function(e) {
    if (canSubmitForm('distributorForm')) {
        const button = this.querySelector('button[type="submit"]');
        addLoadingState(button);
    }
});

// Log page performance
if (window.performance) {
    window.addEventListener('load', function() {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'w' to open WhatsApp
    if (e.key === 'w' && e.ctrlKey) {
        e.preventDefault();
        window.open('https://wa.me/917210996979', '_blank');
    }
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', function() {
    let current = '';
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});
