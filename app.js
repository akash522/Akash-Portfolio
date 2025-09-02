// Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Smooth Scrolling for Navigation Links - Fixed
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active link immediately
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Also handle CTA buttons smooth scrolling
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active Navigation Link Highlighting
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }

    // Navbar Background on Scroll
    function updateNavbarBackground() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            } else {
                navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            }
        }
    }

    // Text typing anima

    // Skill Bar Animation
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        const skillsSection = document.getElementById('skills');
        
        if (!skillsSection) return;
        
        const skillsSectionTop = skillsSection.offsetTop;
        const skillsSectionHeight = skillsSection.offsetHeight;
        const scrollPos = window.scrollY + window.innerHeight;

        if (scrollPos >= skillsSectionTop && window.scrollY <= skillsSectionTop + skillsSectionHeight) {
            skillBars.forEach(bar => {
                if (!bar.classList.contains('animated')) {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                    bar.classList.add('animated');
                }
            });
        }
    }

    // Portfolio Filtering - Fixed
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Set up initial portfolio item styles
    portfolioItems.forEach(item => {
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
        item.style.display = 'block';
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    // Show all items
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    }, 150);
                } else {
                    if (itemCategory === filterValue) {
                        // Show matching items
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'scale(1)';
                            }, 50);
                        }, 150);
                    } else {
                        // Hide non-matching items
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });

    // Contact Form Handling - Fixed
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form submission
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            setTimeout(() => {
                showNotification(`Thank you ${name}! Your message has been sent successfully. I'll get back to you soon.`, 'success');
                this.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }

    // form integration
    (() => {
  emailjs.init("amqGw5e9gxC3Y2mSK");
})();

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.sendForm(
    'service_h0wxiyi',      // Your Service ID
    'template_nn4r8bd',     // Your Template ID
    this
  )
  .then(function() {
      document.getElementById('form-status').innerHTML = "<span style='color: #01cf85;'>Message sent successfully!</span>";
      document.getElementById('contact-form').reset();
  }, function(error) {
      document.getElementById('form-status').innerHTML = "<span style='color: #ff3860;'>Something went wrong. Please try again.</span>";
  });
});


    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system - Enhanced
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        
        // Create notification HTML
        const notificationHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    ${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}
                </div>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        notification.innerHTML = notificationHTML;

        // Add styles
        const notificationStyles = {
            position: 'fixed',
            top: '90px',
            right: '20px',
            background: type === 'success' ? '#00d4ff' : type === 'error' ? '#ff4757' : '#3742fa',
            color: type === 'success' ? '#000' : '#fff',
            padding: '1rem 1.5rem',
            borderRadius: '10px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            zIndex: '10000',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease',
            maxWidth: '350px',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
        };

        Object.assign(notification.style, notificationStyles);
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        const autoRemoveTimeout = setTimeout(() => {
            removeNotification(notification);
        }, 5000);

        // Close button functionality
        const closeButton = notification.querySelector('.notification-close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                clearTimeout(autoRemoveTimeout);
                removeNotification(notification);
            });
        }
    }

    function removeNotification(notification) {
        if (notification && notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }

    // Back to Top Button
    const backToTopButton = document.getElementById('back-to-top');
    
    function toggleBackToTopButton() {
        if (backToTopButton) {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        }
    }

    if (backToTopButton) {
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Scroll animations for elements
    function animateOnScroll() {
        const animatedElements = document.querySelectorAll('.detail-item, .skill-category, .service-card, .portfolio-item');
        
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible && !element.classList.contains('animate-in')) {
                element.classList.add('animate-in');
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Initialize animation styles
    function initializeAnimations() {
        const animatedElements = document.querySelectorAll('.detail-item, .skill-category, .service-card, .portfolio-item');
        
        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px)';
            element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        });
    }

    // Parallax effect for hero background
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-bg-animation');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    }

    // CTA Button Click Effects
    const allButtons = document.querySelectorAll('.btn');
    allButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Initialize everything
    function init() {
        initializeAnimations();
        updateActiveNavLink();
        updateNavbarBackground();
        toggleBackToTopButton();
        animateOnScroll();
        animateSkillBars();
        updateParallax();
    }

    // Scroll event listener with throttling
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(function() {
                updateActiveNavLink();
                updateNavbarBackground();
                toggleBackToTopButton();
                animateOnScroll();
                animateSkillBars();
                updateParallax();
                scrollTimeout = null;
            }, 10);
        }
    });

    // Resize event listener
    window.addEventListener('resize', function() {
        // Close mobile menu on resize
        if (window.innerWidth > 768) {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // Initialize the website
    init();

    // Add extra interactivity
    
    // Hover effects for portfolio items
    const portfolioItemsHover = document.querySelectorAll('.portfolio-item');
    portfolioItemsHover.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (this.style.display !== 'none') {
                this.style.transform = 'translateY(-15px) scale(1.02)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (this.style.display !== 'none') {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Trigger initial animations
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero-name, .hero-title, .hero-bio, .hero-buttons');
            heroElements.forEach((element, index) => {
                setTimeout(() => {
                    if (element) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }
                }, index * 200);
            });
        }, 500);
    });

    // Add focus management for accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close mobile menu on escape
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // Intersection Observer for better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    // Observe elements for animations
    document.querySelectorAll('.detail-item, .skill-category, .service-card, .portfolio-item').forEach(el => {
        observer.observe(el);
    });

    // Add welcome message
    setTimeout(() => {
        console.log('🚀 Akash Kashyap Portfolio - Loaded Successfully!');
        console.log('📧 Contact: akash45kashyap@gmail.com');
        console.log('📱 Phone: +91 8299410470');
        console.log('💼 LinkedIn: linkedin.com/in/iamakashkashyap');
    }, 1000);
});

function openModal(mediaType, src, poster = '') {
  const modal = document.getElementById('project-modal');
  const modalMedia = document.getElementById('modal-media');
  if (mediaType === 'image') {
    modalMedia.innerHTML = `<img src="${src}" style="width:100%;max-height:80vh;border-radius:14px;" alt="">`;
  } else if (mediaType === 'video') {
    modalMedia.innerHTML = `<video src="${src}" controls autoplay poster="${poster}" style="width:100%;max-height:80vh;border-radius:14px;"></video>`;
  }
  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('project-modal').style.display = 'none';
  document.getElementById('modal-media').innerHTML = '';
}
window.onclick = function(event) {
  if (event.target == document.getElementById('project-modal')) closeModal();
}
