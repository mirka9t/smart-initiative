// SMART Academy - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 SMART Academy website loaded');
    
    // Initialize all components
    initializeParticles();
    initializeScrollProgress();
    initializeNavigation();
    initializeAnimations();
    initializeTheme();
    initializeLanguage();
    initializeCounters();
    initializeFormHandlers();
    initializeTeamModals();
    initializeIntersectionObserver();
    
    // Add smooth loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Particle System
function initializeParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position and animation duration
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
        particle.style.animationDelay = Math.random() * 20 + 's';
        
        container.appendChild(particle);
        
        // Remove particle after animation completes
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 40000);
    }
    
    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => createParticle(), i * 100);
    }
    
    // Continuously create new particles
    setInterval(createParticle, 800);
}

// Scroll Progress Indicator
function initializeScrollProgress() {
    const progressFill = document.querySelector('.scroll-progress-fill');
    
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressFill.style.height = scrollPercent + '%';
    }
    
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress(); // Initial call
}

// Navigation
function initializeNavigation() {
    const nav = document.getElementById('navigation');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Navigation scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.backdropFilter = 'blur(15px)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.9)';
            nav.style.backdropFilter = 'blur(10px)';
        }
    });
    
    // Active navigation link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.auto-scroll-section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
}

// Smooth scrolling to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 70; // Account for fixed nav
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Add click handlers for navigation links
document.addEventListener('click', function(e) {
    if (e.target.matches('.nav-link')) {
        e.preventDefault();
        const href = e.target.getAttribute('href');
        if (href.startsWith('#')) {
            const sectionId = href.substring(1);
            scrollToSection(sectionId);
        }
    }
});

// Theme Toggle
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('smart-theme') || 'light';
    applyTheme(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
        localStorage.setItem('smart-theme', newTheme);
    });
    
    function applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark');
            themeIcon.textContent = '☀️';
        } else {
            document.body.classList.remove('dark');
            themeIcon.textContent = '🌙';
        }
    }
}

// Language Toggle
function initializeLanguage() {
    const langToggle = document.getElementById('langToggle');
    const langText = langToggle.querySelector('.lang-text');
    
    // Load saved language
    const savedLang = localStorage.getItem('smart-language') || 'EN';
    langText.textContent = savedLang;
    
    langToggle.addEventListener('click', function() {
        const currentLang = langText.textContent;
        const newLang = currentLang === 'EN' ? 'UZ' : 'EN';
        langText.textContent = newLang;
        localStorage.setItem('smart-language', newLang);
        
        // Here you would implement actual language switching
        console.log('Language switched to:', newLang);
    });
}

// Animated Counters
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current) + '+';
        }, 16);
    }
    
    // Trigger animation when counters come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Animation on Scroll
function initializeAnimations() {
    const animatedElements = document.querySelectorAll('.card-hover, .hero-card, .program-card, .blog-card, .team-member');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotateX(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Intersection Observer for section animations
function initializeIntersectionObserver() {
    const sections = document.querySelectorAll('.auto-scroll-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.2
    });
    
    sections.forEach(section => observer.observe(section));
}

// Form Handlers
function initializeFormHandlers() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmit(this);
        });
    }
}

function handleContactFormSubmit(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        console.log('Contact form submitted:', data);
        
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        // Reset form
        form.reset();
        
        // Restore button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Team Member Modals
function initializeTeamModals() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('click', function() {
            const memberId = this.getAttribute('data-member');
            openTeamModal(memberId);
        });
    });
}

function openTeamModal(memberId) {
    const modal = document.getElementById('teamModal');
    const modalContent = document.getElementById('modalContent');
    
    // Team member data
    const teamData = {
        'sarah-johnson': {
            name: 'Dr. Sarah Johnson',
            role: 'Director of Mathematics',
            specialty: 'Number Theory, Combinatorics',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=400&fit=crop&crop=face',
            bio: 'Dr. Sarah Johnson is a renowned mathematician with over 15 years of experience in number theory and combinatorics. She holds a Ph.D. from MIT and has published over 50 research papers in top-tier journals.',
            education: ['Ph.D. Mathematics, MIT', 'M.S. Applied Mathematics, Stanford', 'B.S. Mathematics, Harvard'],
            achievements: ['Fields Medal nominee 2018', 'Author of "Advanced Number Theory"', 'Lead researcher on Project Euler'],
            courses: ['Advanced Number Theory', 'Combinatorial Mathematics', 'Mathematical Olympiad Preparation']
        },
        'michael-chen': {
            name: 'Prof. Michael Chen',
            role: 'Head of Computer Science',
            specialty: 'AI, Machine Learning',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
            bio: 'Professor Michael Chen is a leading expert in artificial intelligence and machine learning. He has worked at Google Research and has contributed to breakthrough developments in neural networks.',
            education: ['Ph.D. Computer Science, Stanford', 'M.S. AI, Carnegie Mellon', 'B.S. Computer Engineering, UC Berkeley'],
            achievements: ['Google Research Scientist (2015-2020)', 'Author of "Deep Learning Fundamentals"', 'IEEE Fellow'],
            courses: ['Machine Learning', 'Deep Neural Networks', 'AI Ethics and Applications']
        },
        'emily-davis': {
            name: 'Dr. Emily Davis',
            role: 'Physics Department',
            specialty: 'Quantum Physics, Astronomy',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
            bio: 'Dr. Emily Davis is a theoretical physicist specializing in quantum mechanics and astrophysics. She has contributed to major discoveries in quantum computing and dark matter research.',
            education: ['Ph.D. Theoretical Physics, Caltech', 'M.S. Astrophysics, Princeton', 'B.S. Physics, Oxford'],
            achievements: ['CERN Research Fellow', 'Breakthrough Prize finalist', 'Nature Physics editorial board'],
            courses: ['Quantum Mechanics', 'Astrophysics', 'Particle Physics']
        },
        'david-wilson': {
            name: 'Dr. David Wilson',
            role: 'Biology & Chemistry',
            specialty: 'Molecular Biology, Genetics',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
            bio: 'Dr. David Wilson is a molecular biologist with expertise in genetics and biochemistry. His research focuses on gene therapy and personalized medicine.',
            education: ['Ph.D. Molecular Biology, Harvard', 'M.S. Biochemistry, Johns Hopkins', 'B.S. Biology, Yale'],
            achievements: ['NIH Research Grant recipient', 'Published in Cell and Nature', 'Biotech startup founder'],
            courses: ['Molecular Biology', 'Genetics', 'Biochemistry Lab']
        }
    };
    
    const member = teamData[memberId];
    if (!member) return;
    
    modalContent.innerHTML = `
        <div style="padding: 2rem;">
            <div style="display: flex; gap: 2rem; margin-bottom: 2rem;">
                <img src="${member.image}" alt="${member.name}" 
                     style="width: 150px; height: 150px; border-radius: 1rem; object-fit: cover;">
                <div>
                    <h2 style="color: var(--foreground); margin-bottom: 0.5rem;">${member.name}</h2>
                    <p style="color: var(--primary); font-weight: 600; margin-bottom: 0.5rem;">${member.role}</p>
                    <p style="color: var(--muted-foreground); margin-bottom: 1rem;">${member.specialty}</p>
                    <p style="color: var(--muted-foreground); line-height: 1.6;">${member.bio}</p>
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
                <div>
                    <h3 style="color: var(--foreground); margin-bottom: 1rem;">Education</h3>
                    <ul style="list-style: none; padding: 0;">
                        ${member.education.map(edu => `
                            <li style="color: var(--muted-foreground); margin-bottom: 0.5rem; padding-left: 1rem; position: relative;">
                                <span style="position: absolute; left: 0; color: var(--primary);">•</span>
                                ${edu}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div>
                    <h3 style="color: var(--foreground); margin-bottom: 1rem;">Achievements</h3>
                    <ul style="list-style: none; padding: 0;">
                        ${member.achievements.map(achievement => `
                            <li style="color: var(--muted-foreground); margin-bottom: 0.5rem; padding-left: 1rem; position: relative;">
                                <span style="position: absolute; left: 0; color: var(--primary);">🏆</span>
                                ${achievement}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
            
            <div style="margin-top: 2rem;">
                <h3 style="color: var(--foreground); margin-bottom: 1rem;">Courses Taught</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${member.courses.map(course => `
                        <span style="background: var(--primary); color: var(--primary-foreground); 
                                     padding: 0.5rem 1rem; border-radius: 0.5rem; font-size: 0.875rem;">
                            ${course}
                        </span>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeTeamModal() {
    const modal = document.getElementById('teamModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="background: var(--card); border: 1px solid var(--border); 
                    border-radius: 0.75rem; padding: 1rem 1.5rem; margin: 1rem;
                    box-shadow: 0 10px 30px var(--shadow); max-width: 400px;
                    position: relative; overflow: hidden;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
                <span style="font-size: 1.25rem;">
                    ${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
                </span>
                <span style="color: var(--foreground); font-weight: 500;">${message}</span>
            </div>
            <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 3px; 
                        background: ${type === 'success' ? 'var(--smart-success)' : 
                                   type === 'error' ? 'var(--smart-error)' : 'var(--primary)'};
                        animation: progress 3s linear;"></div>
        </div>
    `;
    
    // Add progress animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes progress {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
        }
    `;
    document.head.appendChild(style);
    
    // Position and show notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 0;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
    
    // Add slide animations
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = document.createElement('style');
        notificationStyles.id = 'notification-styles';
        notificationStyles.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(notificationStyles);
    }
}

// Program Card Interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.program-card')) {
        const card = e.target.closest('.program-card');
        const program = card.getAttribute('data-program');
        
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(247, 165, 36, 0.3);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = card.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        card.style.position = 'relative';
        card.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
        
        // Add ripple animation
        if (!document.querySelector('#ripple-styles')) {
            const rippleStyles = document.createElement('style');
            rippleStyles.id = 'ripple-styles';
            rippleStyles.textContent = `
                @keyframes rippleEffect {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(rippleStyles);
        }
        
        console.log('Program selected:', program);
        showNotification(`Learn more about our ${program.replace('-', ' ')} program!`, 'info');
    }
});

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        closeTeamModal();
    }
    
    // Arrow keys for navigation
    if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        scrollToNextSection();
    }
    
    if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        scrollToPrevSection();
    }
});

function scrollToNextSection() {
    const sections = document.querySelectorAll('.auto-scroll-section');
    const current = getCurrentSection();
    const currentIndex = Array.from(sections).indexOf(current);
    const nextSection = sections[currentIndex + 1];
    
    if (nextSection) {
        scrollToSection(nextSection.id);
    }
}

function scrollToPrevSection() {
    const sections = document.querySelectorAll('.auto-scroll-section');
    const current = getCurrentSection();
    const currentIndex = Array.from(sections).indexOf(current);
    const prevSection = sections[currentIndex - 1];
    
    if (prevSection) {
        scrollToSection(prevSection.id);
    }
}

function getCurrentSection() {
    const sections = document.querySelectorAll('.auto-scroll-section');
    let current = sections[0];
    
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
            current = section;
        }
    });
    
    return current;
}

// Performance Optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttled scroll handler
const throttledScrollHandler = debounce(() => {
    // Any expensive scroll operations can go here
}, 16); // 60fps

window.addEventListener('scroll', throttledScrollHandler);

// Lazy load images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', initializeLazyLoading);

// Service Worker for PWA (Progressive Web App)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Global utility functions
window.SMART = {
    scrollToSection,
    showNotification,
    closeTeamModal,
    openTeamModal
};

console.log('🎓 SMART Academy - Ready for Excellence!');