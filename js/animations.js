// ===== Animation Utility Functions =====

// Lerp (Linear Interpolation) function for smooth animations
function lerp(start, end, t) {
    return start * (1 - t) + end * t;
}

// Clamp function to limit a value between min and max
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// Map a value from one range to another
function map(value, in_min, in_max, out_min, out_max) {
    return (value - in_min) * (out_max - out_min) / (in_max - in_min) + out_min;
}

// ===== Parallax Effect =====
class Parallax {
    constructor(elements) {
        this.elements = elements;
        this.initParallax();
    }
    
    initParallax() {
        window.addEventListener('scroll', () => {
            this.elements.forEach(el => {
                const speed = el.dataset.speed || 0.5;
                const yPos = window.scrollY * speed;
                el.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
}

// Initialize parallax effect on elements with data-parallax attribute
const parallaxElements = document.querySelectorAll('[data-parallax]');
if (parallaxElements.length > 0) {
    new Parallax(parallaxElements);
}

// ===== Smooth Mouse Follow Animation =====
class SmoothMouseFollow {
    constructor(element, options = {}) {
        this.element = element;
        this.options = {
            speed: options.speed || 0.1,
            threshold: options.threshold || 0.1
        };
        
        this.mouse = {
            x: 0,
            y: 0
        };
        
        this.current = {
            x: 0,
            y: 0
        };
        
        this.previous = {
            x: 0,
            y: 0
        };
        
        this.lerping = false;
        this.init();
    }
    
    init() {
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
            
            if (!this.lerping) {
                this.lerping = true;
                this.lerpLoop();
            }
        });
    }
    
    lerpLoop() {
        // Calculate new position with lerp
        this.current.x = lerp(this.current.x, this.mouse.x, this.options.speed);
        this.current.y = lerp(this.current.y, this.mouse.y, this.options.speed);
        
        // Calculate the change in position
        const deltaX = Math.abs(this.current.x - this.previous.x);
        const deltaY = Math.abs(this.current.y - this.previous.y);
        
        // Apply the new position to the element
        this.element.style.left = `${this.current.x}px`;
        this.element.style.top = `${this.current.y}px`;
        
        // Update previous position
        this.previous.x = this.current.x;
        this.previous.y = this.current.y;
        
        // Continue the loop if the movement is still significant
        if (deltaX > this.options.threshold || deltaY > this.options.threshold) {
            requestAnimationFrame(() => this.lerpLoop());
        } else {
            this.lerping = false;
        }
    }
}

// Apply smooth mouse follow to the custom cursor
const cursor = document.querySelector('.custom-cursor');
if (cursor) {
    new SmoothMouseFollow(cursor, { speed: 0.15 });
}

// ===== Staggered Animation =====
class StaggeredAnimation {
    constructor(elements, options = {}) {
        this.elements = elements;
        this.options = {
            staggerDelay: options.staggerDelay || 0.1,
            duration: options.duration || 0.8,
            startDelay: options.startDelay || 0,
            className: options.className || 'active',
            threshold: options.threshold || 0.2
        };
        
        this.init();
    }
    
    init() {
        // Create an Intersection Observer
        const observer = new IntersectionObserver(entries => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Calculate delay based on index and options
                    const delay = this.options.startDelay + (index * this.options.staggerDelay);
                    
                    // Add active class with delay
                    setTimeout(() => {
                        entry.target.classList.add(this.options.className);
                    }, delay * 1000);
                    
                    // Unobserve after animation is triggered
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: this.options.threshold
        });
        
        // Observe each element
        this.elements.forEach(el => observer.observe(el));
    }
}

// Apply staggered animations to about cards
const aboutCards = document.querySelectorAll('.about-cards .card');
if (aboutCards.length > 0) {
    new StaggeredAnimation(aboutCards, { staggerDelay: 0.15 });
}

// Apply staggered animations to project cards
const projectCards = document.querySelectorAll('.projects-grid .project-card');
if (projectCards.length > 0) {
    new StaggeredAnimation(projectCards, { staggerDelay: 0.15 });
}

// Apply staggered animations to skill items
const skillItems = document.querySelectorAll('.skill-item');
if (skillItems.length > 0) {
    new StaggeredAnimation(skillItems, { staggerDelay: 0.1 });
}

// ===== Text Scramble Effect =====
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }
    
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];
        
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }
        
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    
    update() {
        let output = '';
        let complete = 0;
        
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="scramble">${char}</span>`;
            } else {
                output += from;
            }
        }
        
        this.el.innerHTML = output;
        
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
    
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// Apply text scramble effect to the heading on load
const scrambleHeading = document.querySelector('.home-section h1');
if (scrambleHeading) {
    const textScramble = new TextScramble(scrambleHeading);
    
    setTimeout(() => {
        textScramble.setText(scrambleHeading.textContent);
    }, 2000);
}

// ===== Magnetic Buttons =====
class MagneticButton {
    constructor(element) {
        this.element = element;
        this.maxDistance = 40; // Max distance for magnetic effect
        this.magneticStrength = 0.4; // Strength of the magnetic effect
        
        this.init();
    }
    
    init() {
        this.element.addEventListener('mousemove', this.handleMouseMove.bind(this));
        this.element.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
    }
    
    handleMouseMove(e) {
        const rect = this.element.getBoundingClientRect();
        
        // Get the center of the button
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate distance from mouse to center
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        
        // Calculate distance from mouse to center
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
        // If mouse is within the max distance
        if (distance < this.maxDistance) {
            // Calculate the movement amount
            const moveX = distanceX * this.magneticStrength;
            const moveY = distanceY * this.magneticStrength;
            
            // Apply transformation
            this.element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
    }
    
    handleMouseLeave() {
        // Reset position
        this.element.style.transform = 'translate(0, 0)';
    }
}

// Apply magnetic effect to primary buttons
const primaryButtons = document.querySelectorAll('.primary-btn');
if (primaryButtons.length > 0) {
    primaryButtons.forEach(btn => new MagneticButton(btn));
}

// ===== Animated Background Gradient =====
class AnimatedGradient {
    constructor(element) {
        this.element = element;
        this.colors = [
            [108, 99, 255],  // Primary color
            [245, 0, 87],    // Secondary color
            [0, 188, 212],   // Tertiary color
            [121, 85, 72]    // Quaternary color
        ];
        this.colorIndex = 0;
        this.angle = 0;
        
        this.init();
    }
    
    init() {
        // Start the animation
        this.animate();
        
        // Change colors periodically
        setInterval(() => {
            this.colorIndex = (this.colorIndex + 1) % this.colors.length;
        }, 5000);
    }
    
    animate() {
        // Increase the angle
        this.angle = (this.angle + 0.1) % 360;
        
        // Calculate the current and next color indices
        const currentColorIndex = this.colorIndex;
        const nextColorIndex = (this.colorIndex + 1) % this.colors.length;
        
        // Get the current and next colors
        const currentColor = this.colors[currentColorIndex];
        const nextColor = this.colors[nextColorIndex];
        
        // Calculate the interpolated color
        const progress = (Math.sin(this.angle * Math.PI / 180) + 1) / 2;
        const r = Math.floor(lerp(currentColor[0], nextColor[0], progress));
        const g = Math.floor(lerp(currentColor[1], nextColor[1], progress));
        const b = Math.floor(lerp(currentColor[2], nextColor[2], progress));
        
        // Set the gradient
        this.element.style.background = `linear-gradient(${this.angle}deg, rgb(${r}, ${g}, ${b}), rgb(${b}, ${r}, ${g}))`;
        
        // Continue the animation
        requestAnimationFrame(this.animate.bind(this));
    }
}

// Apply animated gradient to home section
const homeSection = document.querySelector('.home-section');
if (homeSection) {
    new AnimatedGradient(homeSection);
}

// ===== Tilt Effect =====
class TiltEffect {
    constructor(elements, options = {}) {
        this.elements = elements;
        this.options = {
            max: options.max || 15, // max tilt rotation in degrees
            perspective: options.perspective || 1000, // perspective value
            scale: options.scale || 1.05, // scale on hover
            speed: options.speed || 300, // speed of transition
            easing: options.easing || 'cubic-bezier(.03,.98,.52,.99)' // easing of transition
        };
        
        this.init();
    }
    
    init() {
        this.elements.forEach(el => {
            // Set transition
            el.style.transition = `transform ${this.options.speed}ms ${this.options.easing}`;
            
            // Add event listeners
            el.addEventListener('mouseenter', this.handleMouseEnter.bind(this, el));
            el.addEventListener('mousemove', this.handleMouseMove.bind(this, el));
            el.addEventListener('mouseleave', this.handleMouseLeave.bind(this, el));
        });
    }
    
    handleMouseEnter(el) {
        // Set perspective and scale
        el.style.willChange = 'transform';
        el.style.transform = `perspective(${this.options.perspective}px) scale(${this.options.scale})`;
    }
    
    handleMouseMove(el, e) {
        const rect = el.getBoundingClientRect();
        
        // Calculate the position of the mouse relative to the element
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Calculate the percentage of the position
        const percentX = x / rect.width;
        const percentY = y / rect.height;
        
        // Calculate the tilt value
        const tiltX = (this.options.max / 2 - percentX * this.options.max).toFixed(2);
        const tiltY = (percentY * this.options.max - this.options.max / 2).toFixed(2);
        
        // Apply the transform
        el.style.transform = `perspective(${this.options.perspective}px) rotateX(${tiltY}deg) rotateY(${tiltX}deg) scale(${this.options.scale})`;
    }
    
    handleMouseLeave(el) {
        // Reset transform
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    }
}

// Apply tilt effect to certification cards
const certCards = document.querySelectorAll('.certification-card');
if (certCards.length > 0) {
    new TiltEffect(certCards, { max: 10, scale: 1.03 });
}

// Apply tilt effect to experience card (after it is visible)
const experienceCards = document.querySelectorAll('.experience-card[data-tilt]');
if (experienceCards.length > 0) {
    new TiltEffect(experienceCards, { max: 6, scale: 1.015, perspective: 1200 });
}

// Reveal experience section timeline + staggered details
const experienceSection = document.querySelector('.experience-section');
if (experienceSection) {
    const activateExperience = () => {
        experienceSection.classList.add('in-view');
        // Keep reveal helpers in sync so left/right panels stay visible
        experienceSection.querySelectorAll('.reveal-left, .reveal-right, .reveal-bottom, .reveal-text')
            .forEach((el) => el.classList.add('active'));
    };

    const experienceObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                activateExperience();
                experienceObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -10% 0px'
    });

    experienceObserver.observe(experienceSection);

    // Fallback: if already near section on load, or observer misses
    requestAnimationFrame(() => {
        const rect = experienceSection.getBoundingClientRect();
        const inSight = rect.top < window.innerHeight * 0.9 && rect.bottom > 80;
        if (inSight) activateExperience();
    });

    // Hard safety: never leave details invisible
    setTimeout(activateExperience, 2500);
}

// Stagger education timeline items
const timelineItems = document.querySelectorAll('.timeline-item');
if (timelineItems.length > 0) {
    new StaggeredAnimation(timelineItems, { staggerDelay: 0.18, threshold: 0.15 });
}

// Stagger contact methods
const contactMethods = document.querySelectorAll('.contact-method');
if (contactMethods.length > 0) {
    new StaggeredAnimation(contactMethods, { staggerDelay: 0.12, className: 'active', threshold: 0.2 });
}

// Magnetic secondary buttons
const secondaryButtons = document.querySelectorAll('.secondary-btn');
if (secondaryButtons.length > 0) {
    secondaryButtons.forEach(btn => new MagneticButton(btn));
}

// ===== Particles Animation =====
class Particles {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            count: options.count || 50,
            size: options.size || { min: 2, max: 8 },
            colors: options.colors || ['#6c63ff', '#f50057', '#00bcd4'],
            speed: options.speed || { x: [-0.2, 0.2], y: [-0.2, 0.2] }
        };
        
        this.particles = [];
        this.init();
    }
    
    init() {
        // Create particles
        for (let i = 0; i < this.options.count; i++) {
            this.createParticle();
        }
        
        // Start animation
        this.animate();
    }
    
    createParticle() {
        // Create a new particle element
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random size
        const size = Math.random() * (this.options.size.max - this.options.size.min) + this.options.size.min;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random color
        const color = this.options.colors[Math.floor(Math.random() * this.options.colors.length)];
        particle.style.backgroundColor = color;
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        
        // Random velocity
        const vx = Math.random() * (this.options.speed.x[1] - this.options.speed.x[0]) + this.options.speed.x[0];
        const vy = Math.random() * (this.options.speed.y[1] - this.options.speed.y[0]) + this.options.speed.y[0];
        
        // Add to container
        this.container.appendChild(particle);
        
        // Add to particles array
        this.particles.push({
            element: particle,
            x,
            y,
            vx,
            vy,
            size
        });
    }
    
    animate() {
        // Update particles
        this.particles.forEach(p => {
            // Update position
            p.x += p.vx;
            p.y += p.vy;
            
            // Bounce off edges
            if (p.x < 0 || p.x > 100) p.vx = -p.vx;
            if (p.y < 0 || p.y > 100) p.vy = -p.vy;
            
            // Apply new position
            p.element.style.left = `${p.x}%`;
            p.element.style.top = `${p.y}%`;
        });
        
        // Continue animation
        requestAnimationFrame(this.animate.bind(this));
    }
}

// Initialize particles in the particles container
const particlesContainer = document.querySelector('.particles-container');
if (particlesContainer) {
    new Particles(particlesContainer, {
        count: 30,
        colors: ['#6c63ff', '#f50057', '#00bcd4']
    });
} 