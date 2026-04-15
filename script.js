// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.documentElement;
const icon = themeToggleBtn.querySelector('i');

// Check local storage for theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    body.setAttribute('data-theme', 'light');
    icon.classList.replace('fa-moon', 'fa-sun');
}

themeToggleBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'light') {
        body.removeAttribute('data-theme');
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('portfolio-theme', 'dark');
    } else {
        body.setAttribute('data-theme', 'light');
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('portfolio-theme', 'light');
    }
});

// Scroll Reveal Animation
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Handle staggered children if they exist
            const staggerItems = entry.target.querySelectorAll('.stagger-item');
            if (staggerItems.length > 0) {
                staggerItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('active');
                    }, index * 150); // 150ms delay between each item
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section-reveal').forEach(section => {
    observer.observe(section);
});

// Add scroll event for Navbar styling
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 25px';
        navbar.style.boxShadow = 'var(--glass-shadow)';
    } else {
        navbar.style.padding = '15px 30px';
        navbar.style.boxShadow = 'none';
    }
});

// Smooth scrolling for anchor links (safeguard for browsers that don't support scroll-behavior: smooth in CSS)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Typewriter Effect
document.addEventListener('DOMContentLoaded', () => {
    const typingElements = document.querySelectorAll('.typing-effect');
    
    typingElements.forEach(element => {
        // Find words to type from data-words attribute, or fallback to its text content
        let words = [];
        const dataWords = element.getAttribute('data-words');
        if (dataWords) {
            try {
                words = JSON.parse(dataWords);
            } catch (e) {
                words = [dataWords]; // Fallback if not valid JSON
            }
        } else {
            words = [element.textContent.trim()];
        }
        
        element.textContent = ''; // Clear text immediately
        
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function type() {
            // Guarantee we don't error out if words is empty
            if (words.length === 0 || words[0] === '') return;
            
            const currentWord = words[wordIndex];
            
            // Update text based on deleting state
            if (isDeleting) {
                element.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                element.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }
            
            // Adjust typing speeds
            let typingSpeed = isDeleting ? 50 : 100 + Math.random() * 50;
            
            // If word is fully typed
            if (!isDeleting && charIndex === currentWord.length) {
                typingSpeed = 2000; // Time to wait before deleting
                isDeleting = true;
            } 
            // If word is completely deleted
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length; // Move to the next word
                typingSpeed = 500; // Time to wait before start typing next word
            }
            
            setTimeout(type, typingSpeed);
        }
        
        // Start typing after a short delay
        setTimeout(type, 800);
    });
});
