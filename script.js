document.addEventListener('DOMContentLoaded', function() {
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1].value;
            const message = this.querySelector('textarea').value;
            
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your interest in our IT programs! We\'ll get back to you soon with information about admissions.');
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
   
    createMatrixRain();
    
    
    createFloatingParticles();
 

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-on-scroll');
            }
        });
    }, observerOptions);
    
    
    document.querySelectorAll('.innovation-card, .sdg-card, .solution-item, .impact-stat').forEach(el => {
        observer.observe(el);
    });
    
   
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(21, 1, 64, 0.98)';
        } else {
            navbar.style.background = 'rgba(21, 1, 64, 0.95)';
        }
    });
    
 
    animateCounters();
    
 
    addCardHoverEffects();
    
   
    initializeTooltips();
    
  
    addButtonEffects();
    
   
    initializeProgressBars();
    
  
    typeWriterEffect();
    
   
    initializeParallax();
    
    
    addInteractiveElements();
    
   
    initializeAboutInteractions();
});


function createMatrixRain() {
    const matrixContainer = document.getElementById('matrixRain');
    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    
    for (let i = 0; i < 50; i++) {
        const drop = document.createElement('div');
        drop.className = 'matrix-drop';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDelay = Math.random() * 20 + 's';
        drop.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        let text = '';
        for (let j = 0; j < 20; j++) {
            text += characters[Math.floor(Math.random() * characters.length)] + '<br>';
        }
        drop.innerHTML = text;
        
        matrixContainer.appendChild(drop);
    }
}


function createFloatingParticles() {
    const particlesContainer = document.getElementById('floatingParticles');
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.background = `hsl(${Math.random() * 60 + 270}, 70%, 60%)`;
        
        particlesContainer.appendChild(particle);
    }
}


function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .impact-stat h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + (counter.textContent.includes('+') ? '+' : '') + 
                                    (counter.textContent.includes('%') ? '%' : '') + 
                                    (counter.textContent.includes('M') ? 'M' : '') + 
                                    (counter.textContent.includes('K') ? 'K' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = counter.textContent;
            }
        };
        
      
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}


function addCardHoverEffects() {
    const cards = document.querySelectorAll('.innovation-card, .sdg-card, .solution-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(161, 78, 217, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
}


function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('.feature-tag');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.textContent + ' technology';
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.9);
                color: white;
                padding: 5px 10px;
                border-radius: 5px;
                font-size: 12px;
                z-index: 1000;
                pointer-events: none;
                border: 1px solid #A14ED9;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.top - 30) + 'px';
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}


function addButtonEffects() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .tab-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}


function initializeProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(bar => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.getAttribute('data-width');
                    entry.target.style.width = width + '%';
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(bar);
    });
}


function typeWriterEffect() {
    const heroTitle = document.querySelector('.matrix-text');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 1000);
}


function initializeParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-icon, .matrix-cube');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}


function addInteractiveElements() {
    const wheelSegments = document.querySelectorAll('.wheel-segment');
    wheelSegments.forEach(segment => {
        segment.addEventListener('click', function() {
            this.style.background = 'rgba(161, 78, 217, 0.8)';
            this.style.transform = 'scale(1.1)';
            
            setTimeout(() => {
                this.style.background = 'rgba(161, 78, 217, 0.3)';
                this.style.transform = 'scale(1)';
            }, 300);
        });
    });
    
   
    const mapPoints = document.querySelectorAll('.map-point');
    mapPoints.forEach(point => {
        point.addEventListener('click', function() {
            const region = this.querySelector('span').textContent;
            alert(`Clicking on ${region} - This would show detailed impact data for this region.`);
        });
    });
    
    
    createFloatingActionButton();
    
    createNotificationSystem();
    
    createSearchFunctionality();
    
    createThemeToggle();
}

function createFloatingActionButton() {
    const fab = document.createElement('button');
    fab.className = 'floating-action-btn';
    fab.innerHTML = '<i class="fas fa-rocket"></i>';
    fab.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #A14ED9, #2707F2);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(161, 78, 217, 0.4);
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    fab.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    fab.addEventListener('mouseenter', () => {
        fab.style.transform = 'scale(1.1)';
        fab.style.boxShadow = '0 8px 25px rgba(161, 78, 217, 0.6)';
    });
    
    fab.addEventListener('mouseleave', () => {
        fab.style.transform = 'scale(1)';
        fab.style.boxShadow = '0 4px 15px rgba(161, 78, 217, 0.4)';
    });
    
    document.body.appendChild(fab);
}

function createNotificationSystem() {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #A14ED9, #2707F2);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(161, 78, 217, 0.3);
        z-index: 1000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-info-circle"></i>
            <div>
                <strong>Welcome to College of Computing Science!</strong>
                <p style="margin: 5px 0 0 0; font-size: 14px;">Explore our IT programs and resources for students.</p>
            </div>
            <button onclick="this.parentElement.parentElement.style.transform='translateX(400px)'" 
                    style="background: none; border: none; color: white; cursor: pointer; font-size: 18px;">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 2000);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
    }, 10000);
}

function createSearchFunctionality() {
    const searchBtn = document.createElement('button');
    searchBtn.className = 'search-btn';
    searchBtn.innerHTML = '<i class="fas fa-search"></i>';
    searchBtn.style.cssText = `
        position: fixed;
        top: 50%;
        right: 30px;
        transform: translateY(-50%);
        width: 50px;
        height: 50px;
        background: rgba(161, 78, 217, 0.8);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 18px;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    searchBtn.addEventListener('click', () => {
        const searchTerm = prompt('Search for IT programs, courses, or resources:');
        if (searchTerm) {
            alert(`Searching for: "${searchTerm}"\n\nThis would show relevant results from our course catalog and resources.`);
        }
    });
    
    document.body.appendChild(searchBtn);
}

function createThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-palette"></i>';
    themeToggle.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: rgba(161, 78, 217, 0.8);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 18px;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    let isDark = true;
    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        if (isDark) {
            document.body.style.filter = 'hue-rotate(0deg)';
            themeToggle.innerHTML = '<i class="fas fa-palette"></i>';
        } else {
            document.body.style.filter = 'hue-rotate(180deg)';
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
    
    document.body.appendChild(themeToggle);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

window.addEventListener('load', function() {
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(loading);
    
    setTimeout(() => {
        loading.style.opacity = '0';
        setTimeout(() => {
            loading.remove();
        }, 500);
    }, 1500);
});

document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'h':
                e.preventDefault();
                scrollToSection('home');
                break;
            case 'a':
                e.preventDefault();
                scrollToSection('about');
                break;
            case 's':
                e.preventDefault();
                scrollToSection('solutions');
                break;
            case 'i':
                e.preventDefault();
                scrollToSection('innovation');
                break;
        }
    }
});

let clickCount = 0;
document.querySelector('.logo-icon').addEventListener('click', function() {
    clickCount++;
        if (clickCount === 5) {
            alert('🎉 Easter Egg Found! You\'ve discovered the College of Computing Science secret! 🎉\n\nYou are now part of the IT student community!');
            clickCount = 0;
        }
});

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

const optimizedScroll = debounce(() => {
}, 10);

window.addEventListener('scroll', optimizedScroll);

function initializeAboutInteractions() {
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(161, 78, 217, 0.3)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
        
        item.addEventListener('click', function() {
            const details = this.querySelector('.tech-details');
            if (details) {
                details.style.display = details.style.display === 'block' ? 'none' : 'block';
            }
        });
    });
    
    const valueItems = document.querySelectorAll('.value-item');
    const valueObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });
    
    valueItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.5s ease';
        valueObserver.observe(item);
    });
    
    const missionVisionCards = document.querySelectorAll('.mission-card, .vision-card');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 300);
            }
        });
    }, { threshold: 0.3 });
    
    missionVisionCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = `translateX(${index % 2 === 0 ? '-50px' : '50px'})`;
        card.style.transition = 'all 0.6s ease';
        cardObserver.observe(card);
    });
    
    
    const icons = document.querySelectorAll('.tech-icon, .value-icon');
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.animation = 'float 1s ease-in-out infinite';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
    });
}
