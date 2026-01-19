// ===== DOM Elements =====
const body = document.body;
const preloader = document.querySelector('.preloader');
const themeToggle = document.querySelector('.theme-toggle');
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');
const backToTopBtn = document.querySelector('.back-to-top');
const soundToggle = document.querySelector('.sound-toggle');
const bgMusic = document.getElementById('background-music');
const customCursor = document.querySelector('.custom-cursor');
const customCursorDot = document.querySelector('.custom-cursor-dot');
const contactForm = document.getElementById('contact-form');
const formStatus = document.querySelector('.form-status');
const successMessage = document.querySelector('.success-message');
const errorMessage = document.querySelector('.error-message');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const modalContainer = document.querySelector('.modal-container');
const modal = document.querySelector('.modal');
const modalContent = document.querySelector('.modal-content');
const modalClose = document.querySelector('.modal-close');
const detailBtns = document.querySelectorAll('.details-btn');
const sliderBtns = document.querySelectorAll('.slider-btn');
const sliderDots = document.querySelectorAll('.dot');

// ===== Preloader =====
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hide');
        
        // Animate elements that should appear on page load
        const homeTextElements = document.querySelectorAll('.home-section .reveal-text');
        homeTextElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, 200 * index);
        });
        
        const homeCta = document.querySelector('.home-section .reveal-bottom');
        setTimeout(() => {
            homeCta.classList.add('active');
        }, 800);
        
    }, 1500);
});

// ===== Custom Cursor =====
document.addEventListener('mousemove', (e) => {
    customCursor.style.left = `${e.clientX}px`;
    customCursor.style.top = `${e.clientY}px`;
    
    // The dot follows the cursor more precisely with no delay
    customCursorDot.style.left = `${e.clientX}px`;
    customCursorDot.style.top = `${e.clientY}px`;
});

// Cursor effects on interactive elements
const cursorElements = document.querySelectorAll('a, button, input, textarea, .project-card, .social-icon, .card');

cursorElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        customCursor.style.width = '60px';
        customCursor.style.height = '60px';
        customCursor.style.borderColor = getComputedStyle(document.documentElement).getPropertyValue('--secondary-color');
    });
    
    element.addEventListener('mouseleave', () => {
        customCursor.style.width = '40px';
        customCursor.style.height = '40px';
        customCursor.style.borderColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color');
    });
});

// ===== Theme Toggle =====
// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Save theme preference
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// ===== Sticky Header =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Back to top button
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
    
    // Update active navigation link based on scroll position
    updateActiveNavLink();
});

// Back to top functionality
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Mobile Navigation =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    // Prevent scroll when menu is open
    if (navLinks.classList.contains('active')) {
        body.style.overflow = 'hidden';
        
        // Add sequential animations to nav items
        navItems.forEach((item, index) => {
            item.parentElement.style.setProperty('--item-index', index);
        });
    } else {
        body.style.overflow = 'auto';
    }
});

// Close mobile nav when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            body.style.overflow = 'auto';
        }
    });
});

// ===== Smooth Scrolling Navigation =====
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = item.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Update active class
            navItems.forEach(navItem => navItem.classList.remove('active'));
            item.classList.add('active');
        }
    });
});

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    let currentActive = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentActive = sectionId;
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentActive}`) {
            item.classList.add('active');
        }
    });
}

// ===== Background Music =====
if (bgMusic) {
    soundToggle.addEventListener('click', () => {
        soundToggle.classList.toggle('active');
        
        if (soundToggle.classList.contains('active')) {
            bgMusic.play();
        } else {
            bgMusic.pause();
        }
    });
}

// ===== Contact Form Validation =====
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Get all form inputs
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        // Reset previous errors
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
            group.querySelector('.form-error').textContent = '';
        });
        
        // Validate name
        if (name.value.trim() === '') {
            setError(name, 'Name is required');
            isValid = false;
        }
        
        // Validate email
        if (email.value.trim() === '') {
            setError(email, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            setError(email, 'Please enter a valid email');
            isValid = false;
        }
        
        // Validate subject
        if (subject.value.trim() === '') {
            setError(subject, 'Subject is required');
            isValid = false;
        }
        
        // Validate message
        if (message.value.trim() === '') {
            setError(message, 'Message is required');
            isValid = false;
        }
        
        if (isValid) {
            // Normally here we would send the form data to a server
            // For this example, we'll just simulate a successful submission
            
            // Show loading animation
            contactForm.innerHTML = '<div class="loading-animation"><div></div><div></div><div></div><div></div></div>';
            
            // Simulate form submission delay
            setTimeout(() => {
                formStatus.style.display = 'block';
                successMessage.style.display = 'flex';
                errorMessage.style.display = 'none';
                contactForm.reset();
                
                // Reset form after showing success message
                setTimeout(() => {
                    window.location.reload();
                }, 3000);
            }, 2000);
        }
    });
}

// Helper function to set form error
function setError(input, message) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.form-error');
    
    formGroup.classList.add('error');
    errorElement.textContent = message;
}

// Helper function to validate email
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.toLowerCase());
}

// ===== Project Filtering =====
if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 200);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 500);
                }
            });
        });
    });
}

// ===== Project Modal =====
detailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project');
        const projectDetails = getProjectDetails(projectId);
        
        if (projectDetails) {
            modalContent.innerHTML = `
                <div class="modal-header">
                    <h2>${projectDetails.title}</h2>
                </div>
                <div class="modal-body">
                    <div class="modal-img">
                        <img src="${projectDetails.image}" alt="${projectDetails.title}">
                    </div>
                    <div class="modal-text">
                        <p>${projectDetails.description}</p>
                        <div class="modal-details">
                            <div class="detail-item">
                                <h4>Client</h4>
                                <p>${projectDetails.client}</p>
                            </div>
                            <div class="detail-item">
                                <h4>Date</h4>
                                <p>${projectDetails.date}</p>
                            </div>
                            <div class="detail-item">
                                <h4>Technologies</h4>
                                <div class="project-tags">
                                    ${projectDetails.technologies.map(tech => `<span>${tech}</span>`).join('')}
                                </div>
                            </div>
                        </div>
                        <div class="modal-links">
                            <a href="${projectDetails.demo}" class="btn primary-btn" target="_blank">View Demo</a>
                            <a href="${projectDetails.code}" class="btn secondary-btn" target="_blank">View Code</a>
                        </div>
                    </div>
                </div>
            `;
            
            modalContainer.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal when close button is clicked
modalClose.addEventListener('click', () => {
    modalContainer.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside the modal content
modalContainer.addEventListener('click', (e) => {
    if (e.target === modalContainer) {
        modalContainer.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// Sample project details data (in a real project, this might come from a server)
function getProjectDetails(projectId) {
    const projects = {
        project1: {
            title: 'Modern E-commerce Website',
            image: './assets/images/projects/project1.jpg',
            description: 'A fully responsive e-commerce website with cart functionality, product filtering, user authentication, and payment gateway integration. The design focuses on user experience with smooth animations and intuitive navigation.',
            client: 'FashionHub Inc.',
            date: 'January 2023',
            technologies: ['HTML', 'CSS', 'JavaScript', 'LocalStorage API'],
            demo: '#',
            code: '#'
        },
        project2: {
            title: 'Dashboard UI Design',
            image: './assets/images/projects/project2.jpg',
            description: 'A modern dashboard interface with dark mode, interactive charts, and customizable widgets. This project included creating a complete UI kit with reusable components and a comprehensive style guide.',
            client: 'AnalyticsPro',
            date: 'March 2023',
            technologies: ['Figma', 'UI Design', 'Prototyping', 'UX Research'],
            demo: '#',
            code: '#'
        },
        project3: {
            title: 'Portfolio Template',
            image: './assets/images/projects/project3.jpg',
            description: 'A customizable portfolio template for creative professionals with various sections, animations, and contact form functionality. The design is modern and minimalist, focusing on showcasing work effectively.',
            client: 'Personal Project',
            date: 'May 2023',
            technologies: ['HTML', 'CSS', 'JavaScript', 'Form Validation'],
            demo: '#',
            code: '#'
        },
        project4: {
            title: 'Weather App',
            image: './assets/images/projects/project4.jpg',
            description: 'A weather application with location detection, 5-day forecast, and detailed weather information. The app features beautiful UI transitions based on the current weather and time of day.',
            client: 'WeatherNow',
            date: 'July 2023',
            technologies: ['JavaScript', 'Weather API', 'Geolocation API', 'CSS'],
            demo: '#',
            code: '#'
        }
    };
    
    return projects[projectId];
}

// ===== Certifications Slider =====
if (sliderBtns.length > 0) {
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const sliderContainer = document.querySelector('.slider-container');
    let currentSlide = 0;
    
    // Function to update the slider
    function updateSlider() {
        const translateValue = currentSlide * -100;
        sliderContainer.style.transform = `translateX(${translateValue}%)`;
        
        // Update active dot
        sliderDots.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // Next slide button
    nextBtn.addEventListener('click', () => {
        if (currentSlide < sliderDots.length - 1) {
            currentSlide++;
        } else {
            currentSlide = 0; // Loop back to the first slide
        }
        updateSlider();
    });
    
    // Previous slide button
    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
        } else {
            currentSlide = sliderDots.length - 1; // Loop to the last slide
        }
        updateSlider();
    });
    
    // Dot navigation
    sliderDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlider();
        });
    });
    
    // Automatic slide change (optional)
    setInterval(() => {
        if (currentSlide < sliderDots.length - 1) {
            currentSlide++;
        } else {
            currentSlide = 0;
        }
        updateSlider();
    }, 5000);
}

// ===== Initialize Scroll Reveal Animations =====
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.reveal-text, .reveal-top, .reveal-bottom, .reveal-left, .reveal-right'
    );
    
    const revealElementsOnScroll = () => {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };
    
    // Initial check on page load
    revealElementsOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', revealElementsOnScroll);
}

// Initialize scroll reveal animations
initScrollReveal();

// ===== Initialize Skill Progress Bars =====
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        const percent = item.getAttribute('data-percent');
        const progressBar = item.querySelector('.skill-progress');
        
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBar.style.width = `${percent}%`;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(item);
    });
}

// Initialize circular progress
function initCircularProgress() {
    const circularProgressElements = document.querySelectorAll('.circular-progress');
    
    circularProgressElements.forEach(element => {
        const percent = element.getAttribute('data-percent');
        element.style.setProperty('--percent', `${percent}%`);
    });
}

// Initialize all skill visualizations
window.addEventListener('DOMContentLoaded', () => {
    initSkillBars();
    initCircularProgress();
});

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    initAnimations();
    
    // Handle form submission
    initContactForm();
    
    // Initialize theme toggle
    initThemeToggle();
    
    // Smooth scrolling for navigation links
    initSmoothScroll();
});

// Animation for fade-in elements
function initAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Check if element is in viewport
    const isInViewport = (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85
        );
    };
    
    // Function to add visible class to elements in viewport
    const handleScroll = () => {
        fadeElements.forEach(element => {
            if (isInViewport(element) && !element.classList.contains('visible')) {
                element.classList.add('visible');
            }
        });
    };
    
    // Initial check on page load
    handleScroll();
    
    // Check on scroll
    window.addEventListener('scroll', handleScroll);
}

// ===== Toaster Notification System =====
class Toaster {
    constructor() {
        this.container = document.getElementById('toaster-container');
        this.toasts = [];
    }

    show(message, type = 'info', duration = 5000) {
        const toast = this.createToast(message, type);
        this.container.appendChild(toast);
        this.toasts.push(toast);

        // Trigger animation
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        // Auto remove
        if (duration > 0) {
            setTimeout(() => {
                this.hide(toast);
            }, duration);
        }

        return toast;
    }

    createToast(message, type) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: 'fas fa-check',
            error: 'fas fa-times',
            warning: 'fas fa-exclamation',
            info: 'fas fa-info'
        };

        const titles = {
            success: 'Success!',
            error: 'Error!',
            warning: 'Warning!',
            info: 'Info'
        };

        toast.innerHTML = `
            <div class="toast-header">
                <div style="display: flex; align-items: center;">
                    <div class="toast-icon">
                        <i class="${icons[type]}"></i>
                    </div>
                    <h4 class="toast-title">${titles[type]}</h4>
                </div>
                <button class="toast-close" onclick="toaster.hide(this.closest('.toast'))">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <p class="toast-message">${message}</p>
            <div class="toast-progress"></div>
        `;

        return toast;
    }

    hide(toast) {
        toast.classList.remove('show');
        toast.classList.add('hide');
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
            this.toasts = this.toasts.filter(t => t !== toast);
        }, 400);
    }

    success(message, duration = 5000) {
        return this.show(message, 'success', duration);
    }

    error(message, duration = 7000) {
        return this.show(message, 'error', duration);
    }

    warning(message, duration = 6000) {
        return this.show(message, 'warning', duration);
    }

    info(message, duration = 5000) {
        return this.show(message, 'info', duration);
    }
}

// Initialize toaster
const toaster = new Toaster();

// ===== EmailJS Configuration =====
// Initialize EmailJS with your public key
// You'll need to replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key
let emailjsConfigured = false;

try {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("bNWckVw3OoJLFHDK7"); // Replace with your EmailJS public key
        emailjsConfigured = true;
    }
} catch (error) {
    console.warn('EmailJS not configured. Contact form will use fallback method.');
    emailjsConfigured = false;
}

// Contact form submission
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Clear previous errors
            clearFormErrors();
            
            // Form validation
            let isValid = true;
            let errorMessage = '';

            if (!name) {
                showFieldError('name', 'Name is required');
                isValid = false;
            }

            if (!email) {
                showFieldError('email', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showFieldError('email', 'Please enter a valid email address');
                isValid = false;
            }

            if (!subject) {
                showFieldError('subject', 'Subject is required');
                isValid = false;
            }

            if (!message) {
                showFieldError('message', 'Message is required');
                isValid = false;
            }

            if (!isValid) {
                toaster.error('Please fill in all required fields correctly');
                return;
            }

            // Show loading state
            const submitBtn = contactForm.querySelector('.form-submit');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Prepare email template parameters
            const currentDate = new Date();
            const templateParams = {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message,
                to_email: 'saideepgoud.k1919@gmail.com',
                // Additional details for better email formatting
                reply_to: email,
                contact_subject: `Portfolio Contact: ${subject}`,
                sent_date: currentDate.toLocaleString(),
                formatted_message: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

---
This message was sent from your portfolio contact form.
Sent on: ${currentDate.toLocaleString()}
                `.trim()
            };

            // Send email using EmailJS or fallback method
            if (emailjsConfigured) {
                emailjs.send('service_6o7txmg', 'template_4w2xb9g', templateParams)
                    .then(function(response) {
                        console.log('SUCCESS!', response.status, response.text);
                        toaster.success('Thank you for your message! I will get back to you soon.');
                        contactForm.reset();
                    }, function(error) {
                        console.log('FAILED...', error);
                        toaster.error('Sorry, there was an error sending your message. Please try again or contact me directly at saideepgoud.k1919@gmail.com');
                    })
                    .finally(function() {
                        // Reset button state
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    });
            } else {
                // Fallback method - simulate email sending
                setTimeout(() => {
                    console.log('Email would be sent with data:', templateParams);
                    toaster.success('Thank you for your message! I will get back to you soon. (Demo mode - EmailJS not configured)');
                    contactForm.reset();
                    
                    // Reset button state
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    }
}

// Helper function to validate email
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.toLowerCase());
}

// Helper function to show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    // Add error class
    formGroup.classList.add('error');
    
    // Create or update error message
    let errorElement = formGroup.querySelector('.form-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        formGroup.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

// Helper function to clear form errors
function clearFormErrors() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('error');
        const errorElement = group.querySelector('.form-error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    });
}

// Theme toggle between light and dark mode
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (themeToggle) {
        // Check for saved theme preference or use user's system preference
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const savedTheme = localStorage.getItem('theme');
        
        // Apply the saved theme or system preference
        if (savedTheme === 'dark' || (!savedTheme && prefersDarkMode)) {
            document.body.classList.add('dark-mode');
            themeToggle.classList.add('active');
        }
        
        // Handle theme toggle click
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            themeToggle.classList.toggle('active');
            
            // Save preference to localStorage
            const isDarkMode = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        });
    }
}

// Smooth scrolling for navigation links
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    document.querySelector('.navbar-toggler').classList.remove('active');
                }
                
                // Smooth scroll to element
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust for header height
                    behavior: 'smooth'
                });
            }
        });
    });
} 