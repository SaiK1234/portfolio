// ===== Particles Background =====
class ParticlesBackground {
    constructor(containerSelector, options = {}) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;
        
        // Default options
        this.options = {
            particles: {
                number: options.number || 80,
                density: options.density || 800,
                color: options.color || ['#6c63ff', '#f50057', '#00bcd4'],
                opacity: options.opacity || { min: 0.1, max: 0.5 },
                size: options.size || { min: 1, max: 5 },
                speed: options.speed || { min: 0.2, max: 2 }
            },
            interactivity: {
                hover: options.hover || true,
                click: options.click || true,
                repulse: options.repulse || 100
            },
            responsive: options.responsive || [
                {
                    breakpoint: 768,
                    options: { particles: { number: 50 } }
                },
                {
                    breakpoint: 480,
                    options: { particles: { number: 30 } }
                }
            ]
        };
        
        // Canvas properties
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        
        // Mouse position
        this.mouse = {
            x: null,
            y: null,
            radius: 100
        };
        
        // Initialize
        this.init();
    }
    
    init() {
        // Set canvas
        this.container.appendChild(this.canvas);
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.zIndex = '-1';
        
        // Setup responsive options
        this.checkResponsive();
        
        // Resize canvas
        this.resize();
        window.addEventListener('resize', () => {
            this.resize();
            this.checkResponsive();
            this.createParticles();
        });
        
        // Track mouse position
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });
        
        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
        
        // Handle clicks
        if (this.options.interactivity.click) {
            window.addEventListener('click', (e) => {
                this.createParticleAtPosition(e.x, e.y);
            });
        }
        
        // Create particles
        this.createParticles();
        
        // Start animation
        this.animate();
    }
    
    resize() {
        // Get actual dimensions
        const rect = this.container.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }
    
    checkResponsive() {
        if (!this.options.responsive) return;
        
        const width = window.innerWidth;
        
        // Check each breakpoint
        this.options.responsive.forEach(item => {
            if (width <= item.breakpoint) {
                // Merge options
                for (const key in item.options) {
                    if (typeof item.options[key] === 'object') {
                        Object.assign(this.options[key], item.options[key]);
                    } else {
                        this.options[key] = item.options[key];
                    }
                }
            }
        });
    }
    
    createParticles() {
        this.particles = [];
        
        const particleCount = this.options.particles.number;
        const density = this.options.particles.density;
        
        // Calculate particle count based on canvas area and density
        const area = this.canvas.width * this.canvas.height / 1000;
        const particleCountFinal = particleCount * area / density;
        
        for (let i = 0; i < particleCountFinal; i++) {
            this.particles.push(this.createParticle());
        }
    }
    
    createParticle() {
        // Random color
        const colorOptions = this.options.particles.color;
        let color;
        
        if (Array.isArray(colorOptions)) {
            color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
        } else {
            color = colorOptions;
        }
        
        // Random size
        const size = Math.random() * (this.options.particles.size.max - this.options.particles.size.min) + this.options.particles.size.min;
        
        // Random opacity
        const opacity = Math.random() * (this.options.particles.opacity.max - this.options.particles.opacity.min) + this.options.particles.opacity.min;
        
        // Random speed
        const speed = Math.random() * (this.options.particles.speed.max - this.options.particles.speed.min) + this.options.particles.speed.min;
        
        // Random direction
        const dirX = Math.random() * 2 - 1;
        const dirY = Math.random() * 2 - 1;
        
        // Random position
        const x = Math.random() * this.canvas.width;
        const y = Math.random() * this.canvas.height;
        
        return {
            x,
            y,
            size,
            color,
            opacity,
            speed,
            dirX,
            dirY,
            originalSize: size
        };
    }
    
    createParticleAtPosition(x, y) {
        // Create 5 particles at click position
        for (let i = 0; i < 5; i++) {
            const particle = this.createParticle();
            particle.x = x;
            particle.y = y;
            particle.speed *= 2; // Faster speed for click particles
            this.particles.push(particle);
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((p, index) => {
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.opacity;
            this.ctx.fill();
            
            // Update position
            p.x += p.dirX * p.speed;
            p.y += p.dirY * p.speed;
            
            // Handle mouse interaction
            if (this.options.interactivity.hover && this.mouse.x && this.mouse.y) {
                // Calculate distance between particle and mouse
                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.mouse.radius) {
                    // Calculate force
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    
                    // Repel particle
                    const angleX = dx / distance;
                    const angleY = dy / distance;
                    
                    p.x -= angleX * force * p.speed;
                    p.y -= angleY * force * p.speed;
                    
                    // Grow particle on hover
                    p.size = p.originalSize + (p.originalSize * force);
                } else {
                    // Return to original size
                    p.size = p.originalSize;
                }
            } else {
                p.size = p.originalSize;
            }
            
            // Bounce off edges
            if (p.x > this.canvas.width || p.x < 0) {
                p.dirX = -p.dirX;
            }
            
            if (p.y > this.canvas.height || p.y < 0) {
                p.dirY = -p.dirY;
            }
            
            // Remove particles that go too far outside (with buffer)
            const buffer = 50;
            if (p.x < -buffer || p.x > this.canvas.width + buffer ||
                p.y < -buffer || p.y > this.canvas.height + buffer) {
                this.particles.splice(index, 1);
                this.particles.push(this.createParticle());
            }
        });
        
        // Connect nearby particles with lines
        this.connectParticles();
        
        // Continue animation
        requestAnimationFrame(this.animate.bind(this));
    }
    
    connectParticles() {
        const distance = this.canvas.width * 0.07; // Connect particles within 7% of canvas width
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < distance) {
                    // Calculate line opacity based on distance
                    const opacity = 1 - (dist / distance);
                    
                    // Draw connecting line
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = p1.color;
                    this.ctx.globalAlpha = opacity * 0.2; // Lower opacity for lines
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }
    }
}

// Initialize particles when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Particle background for the home section
    new ParticlesBackground('.particles-container', {
        number: 100,
        color: ['#6c63ff', '#f50057', '#00bcd4'],
        opacity: { min: 0.1, max: 0.3 },
        size: { min: 1, max: 3 },
        speed: { min: 0.2, max: 0.8 }
    });
}); 