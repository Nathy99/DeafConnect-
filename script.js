// DeafConnect JavaScript Functionality
// This file handles all interactive features for the DeafConnect platform

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
        }
    });
});

// Modal Functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        // Add accessibility focus management
        modal.setAttribute('aria-hidden', 'false');
        const firstInput = modal.querySelector('input, button');
        if (firstInput) firstInput.focus();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
    }
}

// Authentication Modal Functions
function showLogin() {
    showModal('loginModal');
}

function showSignup() {
    showModal('signupModal');
}

function showForgotPassword() {
    showModal('forgotPasswordModal');
}

function showEmergency() {
    showModal('emergencyModal');
}

// Service Access Functions
function accessEmergency() {
    showEmergency();
}

function callInterpreter() {
    // Simulate interpreter connection
    alert('🎥 Connecting you to a certified sign language interpreter...\n\nPlease wait while we establish a secure video connection.');
    
    // In a real application, this would:
    // - Check user authentication
    // - Find available interpreters
    // - Establish video call connection
    // - Handle payment/billing
    
    setTimeout(() => {
        alert('✅ Connected! Your interpreter will join the call shortly.');
    }, 2000);
}

function accessSocialWork() {
    // Simulate social work service access
    alert('🤝 Connecting you to social work support services...\n\nYou will be matched with a social worker who understands deaf community needs.');
    
    // In a real application, this would:
    // - Show available social workers
    // - Allow scheduling appointments
    // - Provide resource directories
    // - Connect to community programs
}

function accessEducation() {
    // Simulate education service access
    alert('🎓 Opening education and bursary portal...\n\nHere you can find:\n• Educational opportunities\n• Scholarship programs\n• Financial aid resources\n• Career development support');
    
    // In a real application, this would:
    // - Redirect to education portal
    // - Show available programs
    // - Handle applications
    // - Provide resource downloads
}

// Emergency Service Functions
function contactEmergency(serviceType) {
    const services = {
        police: {
            icon: '👮‍♂️',
            name: 'Police',
            number: '911',
            message: 'Connecting to police emergency services with visual communication support...'
        },
        medical: {
            icon: '🚑',
            name: 'Medical Emergency',
            number: '911',
            message: 'Connecting to medical emergency services with interpreter support...'
        },
        fire: {
            icon: '🚒',
            name: 'Fire Department',
            number: '911',
            message: 'Connecting to fire emergency services with visual communication...'
        }
    };

    const service = services[serviceType];
    if (service) {
        closeModal('emergencyModal');
        
        // Show emergency connection interface
        alert(`🚨 ${service.icon} ${service.name}\n\n${service.message}\n\nYour location has been shared automatically.\nAn interpreter will join the call to assist with communication.`);
        
        // In a real application, this would:
        // - Get user's location
        // - Connect to emergency services
        // - Provide real-time text/video communication
        // - Connect interpreter if needed
        // - Log the emergency call
        
        setTimeout(() => {
            alert('✅ Connected to emergency services!\n\nHelp is on the way. Stay on the line.');
        }, 3000);
    }
}

// Form Handling Functions
function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email') || event.target.querySelector('input[type="email"]').value;
    const password = formData.get('password') || event.target.querySelector('input[type="password"]').value;
    
    // Simulate login process
    if (email && password) {
        alert('🔐 Logging you in...\n\nWelcome back to DeafConnect!');
        closeModal('loginModal');
        
        // In a real application, this would:
        // - Validate credentials
        // - Set authentication tokens
        // - Redirect to dashboard
        // - Update UI for logged-in state
        
        // Update login button to show user is logged in
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.textContent = 'Dashboard';
            loginBtn.onclick = () => alert('👋 Welcome to your dashboard!\n\nHere you can access all your services and settings.');
        }
    }
}

function handleSignup(event) {
    event.preventDefault();
    const inputs = event.target.querySelectorAll('input');
    const name = inputs[0].value;
    const email = inputs[1].value;
    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;
    
    // Basic validation
    if (password !== confirmPassword) {
        alert('❌ Passwords do not match. Please try again.');
        return;
    }
    
    if (name && email && password) {
        alert(`✅ Account created successfully!\n\nWelcome to DeafConnect, ${name}!\n\nYou can now access all our services.`);
        closeModal('signupModal');
        
        // In a real application, this would:
        // - Create user account
        // - Send verification email
        // - Set up user profile
        // - Redirect to onboarding
        
        // Update login button
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.textContent = 'Dashboard';
            loginBtn.onclick = () => alert('👋 Welcome to your new account!\n\nLet\'s get you set up with our services.');
        }
    }
}

function handleContactForm(event) {
    event.preventDefault();
    const inputs = event.target.querySelectorAll('input, textarea');
    const name = inputs[0].value;
    const email = inputs[1].value;
    const message = inputs[2].value;
    
    if (name && email && message) {
        alert(`✅ Message sent successfully!\n\nThank you, ${name}!\n\nWe'll get back to you within 24 hours via email or video call.`);
        
        // Clear form
        event.target.reset();
        
        // In a real application, this would:
        // - Send email to support team
        // - Create support ticket
        // - Send confirmation to user
        // - Schedule follow-up if needed
    }
}

// Forgot Password Function
function handleForgotPassword(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    if (email) {
        alert(`📧 Password reset link sent!\n\nWe've sent a password reset link to ${email}.\n\nPlease check your email and follow the instructions to reset your password.\n\nIf you don't see the email, check your spam folder.`);
        closeModal('forgotPasswordModal');
        
        // In a real application, this would:
        // - Validate email exists in database
        // - Generate secure reset token
        // - Send email with reset link
        // - Set token expiration time
        // - Log the password reset request
    }
}

// Empowerment Message Pop-up Function
function showEmpowermentMessage(messageNumber) {
    const messages = {
        1: "🌟 Empowering Communication!",
        2: "🤝 Building Meaningful Connections!",
        3: "💪 Fostering Independence & Inclusion!",
        4: "🌍 Creating an Accessible World!",
        5: "🔗 Strengthening Community Bridges!",
        6: "🚀 Inspiring Future Success!",
        7: "❤️ Celebrating Deaf Culture & Rights!"
    };
    
    const popup = document.getElementById('empowermentPopup');
    const messageSpan = document.getElementById('popupMessage');
    
    if (popup && messageSpan && messages[messageNumber]) {
        messageSpan.textContent = messages[messageNumber];
        
        // Show popup with animation
        popup.classList.remove('hide');
        popup.classList.add('show');
        
        // Hide popup after 2 seconds
        setTimeout(() => {
            popup.classList.remove('show');
            popup.classList.add('hide');
        }, 2000);
    }
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        }
    });
});

// Keyboard accessibility for modals
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="block"]');
        if (openModal) {
            openModal.style.display = 'none';
            openModal.setAttribute('aria-hidden', 'true');
        }
    }
});

// Initialize accessibility attributes
document.addEventListener('DOMContentLoaded', () => {
    // Set initial aria-hidden for modals
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.setAttribute('aria-hidden', 'true');
        modal.setAttribute('role', 'dialog');
    });
    
    // Add loading animation for service buttons
    const serviceButtons = document.querySelectorAll('.btn-service');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 2000);
        });
    });
    
    console.log('🤝 DeafConnect platform initialized successfully!');
    console.log('🔧 All interactive features are ready.');
    console.log('♿ Accessibility features enabled.');
});