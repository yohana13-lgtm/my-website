// ============================================
// 1. TYPING ANIMATION
// ============================================
const typingText = document.getElementById('typingText');
const roles = ['Web Developer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before typing new word
    }
    
    setTimeout(typeEffect, typingSpeed);
}

// Start typing animation when page loads
document.addEventListener('DOMContentLoaded', typeEffect);

// ============================================
// 2. MOBILE MENU TOGGLE
// ============================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileMenuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ============================================
// 3. ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
        } else {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// ============================================
// 4. NAVBAR STYLE ON SCROLL
// ============================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// 5. PROJECT FILTER DROPDOWN
// ============================================
const projectFilter = document.getElementById('projectFilter');
const projectCards = document.querySelectorAll('.project-card');

projectFilter.addEventListener('change', function() {
    const filterValue = this.value.toLowerCase();
    
    projectCards.forEach(card => {
        const tags = card.getAttribute('data-tags').toLowerCase();
        
        if (filterValue === 'all' || tags.includes(filterValue)) {
            card.classList.remove('hidden');
            // Add fade-in animation
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.classList.add('hidden');
        }
    });
});

// ============================================
// 6. PROJECT MODAL
// ============================================
const modal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

// Project details data
const projectDetails = {
    1: {
        title: 'Website Sistem Informasi Profil Klinik Gigi Max+ Dental Care',
        description: 'Website profil klinik gigi berbasis web yang menampilkan informasi layanan, jadwal dokter, dan lokasi cabang.',
        features: [
            'Menampilkan informasi layanan klinik secara dinamis',
            'Jadwal dokter yang dapat diperbarui secara real-time',
            'Lokasi cabang dengan integrasi Google Maps',
            'Integrasi API untuk data dinamis',
            'Responsive design untuk semua perangkat',
            'Admin panel untuk pengelolaan konten'
        ],
        technologies: 'PHP, MySQL, JavaScript, Bootstrap, API & JSON',
        duration: '3 bulan',
        role: 'Full Stack Developer'
    },
    2: {
        title: 'Sistem Admin Pencatatan Apotek',
        description: 'Aplikasi berbasis web untuk pencatatan data obat, transaksi, karyawan, dan supplier pada apotek.',
        features: [
            'Manajemen data obat dan stok',
            'Pencatatan transaksi penjualan',
            'Manajemen karyawan dan supplier',
            'Laporan transaksi dan stok',
            'Dashboard analytics untuk monitoring',
            'User authentication dan authorization'
        ],
        technologies: 'PHP, MySQL, JavaScript, Bootstrap',
        duration: '2 bulan',
        role: 'Full Stack Developer'
    },
    3: {
        title: 'Cinema Reservation System',
        description: 'Sistem reservasi tiket bioskop berbasis web yang memungkinkan pengguna memilih jadwal film, kursi, dan melakukan pemesanan secara online.',
        features: [
            'Pemilihan jadwal film dan jam tayang',
            'Sistem pemilihan kursi interaktif',
            'Proses booking online yang mudah',
            'Manajemen pembayaran',
            'E-ticket generation',
            'Admin panel untuk manajemen film dan jadwal'
        ],
        technologies: 'PHP, MySQL, JavaScript, Bootstrap',
        duration: '2.5 bulan',
        role: 'Full Stack Developer'
    }
};

// Open modal when clicking detail button
const detailButtons = document.querySelectorAll('.btn-detail');
detailButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        modalTitle.textContent = project.title;
        modalBody.innerHTML = `
            <p><strong>Deskripsi:</strong> ${project.description}</p>
            <h4>Fitur Utama:</h4>
            <ul>
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <p><strong>Teknologi:</strong> ${project.technologies}</p>
            <p><strong>Durasi Pengerjaan:</strong> ${project.duration}</p>
            <p><strong>Role:</strong> ${project.role}</p>
        `;
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
});

// Close modal
modalClose.addEventListener('click', closeModal);

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore scrolling
}

// ============================================
// 7. FORM VALIDATION
// ============================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Validation functions
function validateName(name) {
    return name.trim().length >= 3;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateSubject(subject) {
    return subject.trim().length >= 5;
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// Show error message
function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId + 'Error');
    
    input.classList.add('error');
    errorElement.textContent = message;
}

// Clear error message
function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId + 'Error');
    
    input.classList.remove('error');
    errorElement.textContent = '';
}

// Real-time validation
document.getElementById('name').addEventListener('blur', function() {
    if (!validateName(this.value)) {
        showError('name', 'Name must be at least 3 characters');
    } else {
        clearError('name');
    }
});

document.getElementById('email').addEventListener('blur', function() {
    if (!validateEmail(this.value)) {
        showError('email', 'Please enter a valid email address');
    } else {
        clearError('email');
    }
});

document.getElementById('subject').addEventListener('blur', function() {
    if (!validateSubject(this.value)) {
        showError('subject', 'Subject must be at least 5 characters');
    } else {
        clearError('subject');
    }
});

document.getElementById('message').addEventListener('blur', function() {
    if (!validateMessage(this.value)) {
        showError('message', 'Message must be at least 10 characters');
    } else {
        clearError('message');
    }
});

// Form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Clear previous errors
    clearError('name');
    clearError('email');
    clearError('subject');
    clearError('message');
    
    // Validate all fields
    let isValid = true;
    
    if (!validateName(name)) {
        showError('name', 'Name must be at least 3 characters');
        isValid = false;
    }
    
    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!validateSubject(subject)) {
        showError('subject', 'Subject must be at least 5 characters');
        isValid = false;
    }
    
    if (!validateMessage(message)) {
        showError('message', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    // If form is valid, show success message
    if (isValid) {
        formMessage.textContent = 'Thank you! Your message has been sent successfully. I will get back to you soon.';
        formMessage.className = 'form-message success';
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
        
        // Log form data (in production, you would send this to a server)
        console.log('Form submitted:', { name, email, subject, message });
    } else {
        formMessage.textContent = 'Please fix the errors above before submitting.';
        formMessage.className = 'form-message error';
        
        // Hide error message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
});

// ============================================
// 8. SCROLL TO TOP BUTTON
// ============================================
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// 9. SMOOTH SCROLL FOR NAVIGATION LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Adjust for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});