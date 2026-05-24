// ========================================
// ENHANCED SCROLL REVEAL ANIMATION SYSTEM
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Enhanced scroll reveal animation system loaded');

    // Initialize Intersection Observer for scroll animations
    const scrollRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class to trigger animation
                entry.target.classList.add('active');
                
                // Keep the element visible after animation
                // (Don't unobserve - elements stay active)
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: '0px 0px -50px 0px' // Start animation slightly before element enters viewport
    });

    // Observe all elements with scroll-reveal class
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    scrollRevealElements.forEach(element => {
        scrollRevealObserver.observe(element);
    });

    console.log(`✓ Observing ${scrollRevealElements.length} elements for scroll animations`);

    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(number => {
        const suffix = number.dataset.suffix || '';
        number.textContent = `1${suffix}`;
    });

    function animateStatNumber(element) {
        if (element.dataset.counted === 'true') {
            return;
        }

        element.dataset.counted = 'true';

        const target = Number(element.dataset.target || 0);
        const suffix = element.dataset.suffix || '';
        const duration = 1600;
        const startTime = performance.now();
        element.textContent = `1${suffix}`;

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.max(1, Math.round(1 + (target - 1) * easedProgress));

            element.textContent = `${currentValue}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = `${target}${suffix}`;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if (statNumbers.length) {
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const number = entry.target.matches('.stat-number')
                        ? entry.target
                        : entry.target.querySelector('.stat-number');

                    if (number) {
                        animateStatNumber(number);
                    }

                    statObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.25,
            rootMargin: '0px 0px -80px 0px'
        });

        statNumbers.forEach(number => {
            const statCard = number.closest('.stat-item');
            statObserver.observe(statCard || number);
        });
    }

    // Trigger animations for elements already in viewport on page load
    setTimeout(() => {
        scrollRevealElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isInViewport = (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
            
            if (isInViewport) {
                element.classList.add('active');
            }
        });

        statNumbers.forEach(number => {
            const rect = number.getBoundingClientRect();
            const isInViewport = (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );

            if (isInViewport) {
                animateStatNumber(number);
            }
        });
    }, 100);
});

// ========================================
// MENU TOGGLE & NAVIGATION
// ========================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// VIDEO BACKGROUND CONTROLS
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const heroVideo = document.querySelector('.hero-video');
    
    if (heroVideo) {
        // Ensure video plays
        heroVideo.play().catch(error => {
            console.log('Video autoplay failed:', error);
        });
        
        // Pause video when not visible (performance optimization)
        const observerOptions = {
            threshold: 0.25
        };
        
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    heroVideo.play();
                } else {
                    heroVideo.pause();
                }
            });
        }, observerOptions);
        
        videoObserver.observe(heroVideo);
        
        console.log('✓ Hero video background initialized');
    }
});

// ========================================
// NAVBAR BACKGROUND ON SCROLL
// ========================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
});

// ========================================
// WHATSAPP ENQUIRY FORM - COMPLETE FUNCTIONALITY
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('WhatsApp Form Integration Loaded');

    // Form initialization
    const form = document.getElementById('enquiryForm');
    const submitBtn = document.querySelector('.submit-btn');

    if (!form || !submitBtn) {
        console.error('Form or submit button not found');
        return;
    }

    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            validateField(input);
        });

        input.addEventListener('focus', function() {
            clearError(input);
        });

        input.addEventListener('blur', function() {
            if (input.value.trim()) {
                validateField(input);
            }
        });
    });

    // Form submission with WhatsApp
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        console.log('Form submitted');

        // Validate all fields
        let isValid = true;
        let firstInvalidField = null;

        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
                if (!firstInvalidField) {
                    firstInvalidField = input;
                }
            }
        });

        if (!isValid) {
            if (firstInvalidField) {
                firstInvalidField.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
                firstInvalidField.focus();
                firstInvalidField.classList.add('shake');
                setTimeout(() => {
                    firstInvalidField.classList.remove('shake');
                }, 500);
            }
            showNotification('Please correct all errors before submitting', 'error');
            return;
        }

        // Disable button to prevent double submission
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg class="btn-icon spinner" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="white" stroke-width="4" fill="none" opacity="0.3"/>
                <path d="M12 2a10 10 0 0 1 10 10" stroke="white" stroke-width="4" fill="none"/>
            </svg>
            <span>Opening WhatsApp...</span>
        `;
        submitBtn.style.opacity = '0.8';

        // Add spinner animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
            .spinner {
                animation: spin 1s linear infinite;
            }
        `;
        document.head.appendChild(style);

        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value.trim(),
            phoneNumber: document.getElementById('phoneNumber').value.trim(),
            emailAddress: document.getElementById('emailAddress').value.trim(),
            location: document.getElementById('location').value.trim(),
            message: document.getElementById('message').value.trim() || 'No additional details provided'
        };

        console.log('Form Data:', formData);

        // Create WhatsApp message
        const whatsappMessage = createWhatsAppMessage(
            formData.fullName,
            formData.phoneNumber,
            formData.emailAddress,
            formData.location,
            formData.message
        );

        // Owner's WhatsApp number
        const ownerWhatsAppNumber = '919791141011';

        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${ownerWhatsAppNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        console.log('Opening WhatsApp...');

        // Open WhatsApp after short delay
        setTimeout(() => {
            const whatsappWindow = window.open(whatsappURL, '_blank');
            
            if (whatsappWindow) {
                console.log('WhatsApp opened successfully');
                showNotification('WhatsApp opened! Please click "Send" to submit your enquiry.', 'success');
                
                setTimeout(() => {
                    form.reset();
                    resetSubmitButton();
                }, 1500);
            } else {
                console.warn('WhatsApp popup blocked');
                showNotification('Please allow popups to open WhatsApp', 'error');
                resetSubmitButton();
                
                setTimeout(() => {
                    if (confirm('Click OK to open WhatsApp in this tab')) {
                        window.location.href = whatsappURL;
                    } else {
                        resetSubmitButton();
                    }
                }, 500);
            }
        }, 500);
    });

    // Validation functions
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        clearError(field);

        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address (e.g., name@example.com)';
            }
        }
        else if (field.type === 'tel' && value) {
            const phoneRegex = /^[0-9]{10,15}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid 10-15 digit phone number';
            }
        }
        else if (field.id === 'fullName' && value) {
            const nameRegex = /^[a-zA-Z\s.]+$/;
            if (!nameRegex.test(value)) {
                isValid = false;
                errorMessage = 'Name should only contain letters';
            }
        }

        if (!isValid) {
            showFieldError(field, errorMessage);
        }

        field.style.borderColor = isValid ? '#e2e8f0' : '#e53e3e';
        
        return isValid;
    }

    function showFieldError(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-msg';
        errorDiv.textContent = message;
        field.parentElement.appendChild(errorDiv);
        
        field.classList.add('shake');
        setTimeout(() => field.classList.remove('shake'), 500);
    }

    function clearError(field) {
        const errorMsg = field.parentElement.querySelector('.error-msg');
        if (errorMsg) {
            errorMsg.remove();
        }
        field.style.borderColor = '#e2e8f0';
    }

    // WhatsApp message formatter
    function createWhatsAppMessage(name, phone, email, location, message) {
        const currentDate = new Date();
        const formattedDate = currentDate.toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });

        const whatsappText = `🏗️ *NEW CONSTRUCTION ENQUIRY*
━━━━━━━━━━━━━━━━━━━━━━

📝 *ENQUIRY DETAILS*

👤 *Name:* ${name}
📞 *Phone:* ${phone}
📧 *Email:* ${email}
📍 *Location:* ${location}

💬 *Project Details:*
${message}

━━━━━━━━━━━━━━━━━━━━━━
📅 *Submitted:* ${formattedDate}
🌐 *Source:* Website Enquiry Form

_Thank you for contacting Shree Maruthi Construction. We'll respond shortly!_`;

        return whatsappText;
    }

    // Notification system
    function showNotification(message, type = 'success') {
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        const notification = document.createElement('div');
        notification.className = `notification ${type}-notification`;
        
        const icon = type === 'success' ? '✓' : '⚠';
        const title = type === 'success' ? 'Success!' : 'Error';
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 28px; flex-shrink: 0;">${icon}</span>
                <div>
                    <h4 style="margin: 0 0 5px 0; font-size: 1.1rem; font-weight: 700;">${title}</h4>
                    <p style="margin: 0; font-size: 0.95rem; line-height: 1.4;">${message}</p>
                </div>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);

        notification.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        });
    }

    // Reset submit button
    function resetSubmitButton() {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.innerHTML = `
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="btn-icon">
                <path d="M16 0C7.164 0 0 7.164 0 16c0 2.828.736 5.484 2.02 7.78L0 32l8.448-2.016A15.927 15.927 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0z" fill="#fff"/>
                <path d="M23.132 19.864c-.392-.196-2.32-1.144-2.68-1.276-.36-.132-.62-.196-.88.196-.26.392-1.008 1.276-1.236 1.536-.228.26-.456.292-.848.096-.392-.196-1.656-.612-3.152-1.948-1.164-1.04-1.952-2.324-2.18-2.716-.228-.392-.024-.604.172-.8.176-.176.392-.456.588-.684.196-.228.26-.392.392-.652.132-.26.066-.488-.032-.684-.098-.196-.88-2.12-1.204-2.9-.316-.76-.636-.656-.88-.668-.228-.012-.488-.012-.748-.012-.26 0-.684.096-1.044.488-.36.392-1.376 1.344-1.376 3.276s1.408 3.8 1.604 4.06c.196.26 2.768 4.228 6.708 5.928.936.404 1.668.644 2.236.824.94.296 1.796.256 2.472.156.752-.112 2.32-.948 2.644-1.864.324-.916.324-1.7.228-1.864-.096-.164-.356-.26-.748-.456z" fill="#16a34a"/>
            </svg>
            <span>Send via WhatsApp</span>
        `;
    }

    console.log('✓ WhatsApp Form fully initialized and ready!');
});

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// PREVENT FORM RESUBMISSION ON PAGE REFRESH
// ========================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

console.log('🚀 Shree Maruthi Construction - All Features Active with Enhanced Animations');


