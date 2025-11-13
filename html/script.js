// ========== Professional Website Enhancements ==========

// ========== 1. Smooth Scroll & Active Navigation ==========
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-list a');
  
  // Smooth scroll for anchor links
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          
          // Close mobile menu
          const navToggle = document.querySelector('.nav-toggle');
          const navList = document.querySelector('.nav-list');
          navToggle.setAttribute('aria-expanded', 'false');
          navList.classList.remove('open');
        }
      }
    });
  });

  // Update active nav link on scroll
  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-list a');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 200;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}

// Add active link styling
const style = document.createElement('style');
style.textContent = `
  .nav-list a.active {
    color: var(--primary-color) !important;
    border-bottom-color: var(--accent-color) !important;
  }
`;
document.head.appendChild(style);

// ========== 2. Scroll Progress Indicator ==========
function createScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    width: 0%;
    z-index: 1000;
    transition: width 0.2s ease;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', function() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
}
createScrollProgress();

// ========== 3. Lazy Loading Images ==========
function initLazyLoading() {
  const images = document.querySelectorAll('img');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}
initLazyLoading();

// ========== 4. Counter Animation ==========
function initCounterAnimation() {
  const counters = document.querySelectorAll('.counter');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000;
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// ========== 5. Form Validation & Enhancement ==========
function initFormValidation() {
  const forms = document.querySelectorAll('.form-card');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (validateForm(this)) {
        showSuccessMessage(this);
        this.reset();
      }
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => validateField(input));
    });
  });
}

function validateForm(form) {
  let isValid = true;
  const fields = form.querySelectorAll('[required]');
  
  fields.forEach(field => {
    if (!validateField(field)) {
      isValid = false;
    }
  });
  
  return isValid;
}

function validateField(field) {
  let isValid = true;
  const value = field.value.trim();

  // Remove previous error state
  field.classList.remove('error');
  const errorMsg = field.parentElement.querySelector('.error-message');
  if (errorMsg) errorMsg.remove();

  if (field.hasAttribute('required') && !value) {
    showFieldError(field, 'This field is required');
    isValid = false;
  } else if (field.type === 'email' && value && !isValidEmail(value)) {
    showFieldError(field, 'Please enter a valid email');
    isValid = false;
  } else if (field.type === 'tel' && value && !isValidPhone(value)) {
    showFieldError(field, 'Please enter a valid phone number');
    isValid = false;
  }

  return isValid;
}

function showFieldError(field, message) {
  field.classList.add('error');
  const errorDiv = document.createElement('small');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  errorDiv.style.cssText = `
    display: block;
    color: #e53e3e;
    font-size: 0.85rem;
    margin-top: 0.25rem;
  `;
  field.parentElement.appendChild(errorDiv);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[0-9\-\+\s\(\)]{10,}$/.test(phone);
}

function showSuccessMessage(form) {
  const formTitle = form.parentElement.querySelector('h3');
  const formName = formTitle ? formTitle.textContent : 'Form';
  
  // Create success notification
  const notification = document.createElement('div');
  notification.className = 'notification success';
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-icon">✓</span>
      <div>
        <h4>Success!</h4>
        <p>${formName} submitted successfully. We'll get back to you soon!</p>
      </div>
      <button class="notification-close">&times;</button>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Trigger animation
  setTimeout(() => notification.classList.add('show'), 10);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 5000);
  
  // Manual close button
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  });
}

// Add form validation styles
const formStyle = document.createElement('style');
formStyle.textContent = `
  input.error,
  textarea.error,
  select.error {
    border-color: #e53e3e !important;
    background-color: #fff5f5 !important;
  }

  .notification {
    position: fixed;
    bottom: -400px;
    right: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    z-index: 2000;
    max-width: 400px;
    transition: bottom 0.3s ease;
  }

  .notification.show {
    bottom: 20px;
  }

  .notification-content {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1.5rem;
  }

  .notification.success {
    border-left: 4px solid #48bb78;
  }

  .notification-icon {
    font-size: 1.5rem;
    color: #48bb78;
    font-weight: bold;
  }

  .notification h4 {
    margin: 0 0 0.25rem 0;
    color: #22543d;
  }

  .notification p {
    margin: 0;
    color: #276749;
    font-size: 0.9rem;
  }

  .notification-close {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #cbd5e0;
  }

  .notification-close:hover {
    color: #718096;
  }

  @media (max-width: 600px) {
    .notification {
      max-width: calc(100% - 40px);
      right: 20px;
      left: 20px;
    }
  }
`;
document.head.appendChild(formStyle);

initFormValidation();

// ========== 6. Scroll-to-Top Button ==========
function createScrollToTopButton() {
  const button = document.createElement('button');
  button.className = 'scroll-to-top';
  button.innerHTML = '📞';
  button.title = 'Show contact';
  button.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.5rem;
    display: none;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
    font-weight: bold;
  `;

  document.body.appendChild(button);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      button.style.display = 'flex';
      button.style.alignItems = 'center';
      button.style.justifyContent = 'center';
    } else {
      button.style.display = 'none';
    }
  });

  // Create a bottom contact popup (phone & email) and toggle it when the button is clicked
  let contactPopup = document.getElementById('contactPopupBottom');
  if (!contactPopup) {
    contactPopup = document.createElement('div');
    contactPopup.id = 'contactPopupBottom';
    contactPopup.className = 'contact-popup bottom';
    contactPopup.setAttribute('role', 'dialog');
    contactPopup.setAttribute('aria-hidden', 'true');
    contactPopup.setAttribute('aria-label', 'School contact');
    contactPopup.innerHTML = `
      <a class="contact-phone" href="tel:+97771450266">📞 +977-71-450266</a>
      <a class="contact-email" href="mailto:nawaratnabtl@gmail.com">✉️ nawaratnabtl@gmail.com</a>
    `;
    document.body.appendChild(contactPopup);
  }

  button.addEventListener('click', (e) => {
    e.preventDefault();
    const isOpen = contactPopup.classList.toggle('open');
    contactPopup.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (isOpen) {
      const phoneLink = contactPopup.querySelector('.contact-phone');
      if (phoneLink) phoneLink.focus();
    }
  });

  // Close popup when clicking outside or pressing Escape
  document.addEventListener('click', (ev) => {
    if (!contactPopup.contains(ev.target) && !button.contains(ev.target)) {
      if (contactPopup.classList.contains('open')) {
        contactPopup.classList.remove('open');
        contactPopup.setAttribute('aria-hidden', 'true');
      }
    }
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && contactPopup.classList.contains('open')) {
      contactPopup.classList.remove('open');
      contactPopup.setAttribute('aria-hidden', 'true');
    }
  });

  button.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
  });

  button.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
}
createScrollToTopButton();

// ========== 7. Image Gallery Light Box ==========
function initGalleryLightbox() {
  const galleryImages = document.querySelectorAll('.gallery-grid img');
  
  galleryImages.forEach((img, index) => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => openLightbox(index, galleryImages));
  });
}

function openLightbox(index, images) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox-overlay"></div>
    <div class="lightbox-container">
      <button class="lightbox-close">&times;</button>
      <button class="lightbox-prev">❮</button>
      <img class="lightbox-image" src="${images[index].src}" alt="${images[index].alt}">
      <button class="lightbox-next">❯</button>
      <div class="lightbox-counter">${index + 1} / ${images.length}</div>
    </div>
  `;

  document.body.appendChild(lightbox);
  let currentIndex = index;

  // Close lightbox
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.remove());
  lightbox.querySelector('.lightbox-overlay').addEventListener('click', () => lightbox.remove());

  // Navigation
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateLightboxImage(lightbox, images[currentIndex], currentIndex, images.length);
  });

  lightbox.querySelector('.lightbox-next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateLightboxImage(lightbox, images[currentIndex], currentIndex, images.length);
  });

  // Keyboard navigation
  const keyListener = (e) => {
    if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateLightboxImage(lightbox, images[currentIndex], currentIndex, images.length);
    } else if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % images.length;
      updateLightboxImage(lightbox, images[currentIndex], currentIndex, images.length);
    } else if (e.key === 'Escape') {
      lightbox.remove();
      document.removeEventListener('keydown', keyListener);
    }
  };
  document.addEventListener('keydown', keyListener);
}

function updateLightboxImage(lightbox, image, index, total) {
  lightbox.querySelector('.lightbox-image').src = image.src;
  lightbox.querySelector('.lightbox-image').alt = image.alt;
  lightbox.querySelector('.lightbox-counter').textContent = `${index + 1} / ${total}`;
}

// Add lightbox styles
const lightboxStyle = document.createElement('style');
lightboxStyle.textContent = `
  .lightbox {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 3000;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .lightbox-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
  }

  .lightbox-container {
    position: relative;
    z-index: 3001;
    max-width: 90%;
    max-height: 90vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .lightbox-image {
    max-width: 100%;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 8px;
  }

  .lightbox-close,
  .lightbox-prev,
  .lightbox-next {
    position: absolute;
    background: rgba(255, 255, 255, 0.2);
    color: white;
    border: none;
    padding: 1rem;
    cursor: pointer;
    font-size: 2rem;
    border-radius: 4px;
    transition: background 0.3s ease;
    z-index: 3002;
  }

  .lightbox-close:hover,
  .lightbox-prev:hover,
  .lightbox-next:hover {
    background: rgba(255, 255, 255, 0.4);
  }

  .lightbox-close {
    top: 10px;
    right: 10px;
  }

  .lightbox-prev {
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
  }

  .lightbox-next {
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
  }

  .lightbox-counter {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    background: rgba(0, 0, 0, 0.5);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    .lightbox-image {
      max-height: 70vh;
    }
  }
`;
document.head.appendChild(lightboxStyle);

initGalleryLightbox();

// ========== 8. Animated Counter Stats ==========
function initStatsAnimation() {
  const stats = document.querySelectorAll('.stat-box');
  
  if (stats.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statNumber = entry.target.querySelector('.stat-number');
          if (statNumber && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            animateStat(statNumber);
          }
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
  }
}

function animateStat(element) {
  const finalValue = parseInt(element.getAttribute('data-value'));
  let currentValue = 0;
  const increment = Math.ceil(finalValue / 30);

  const interval = setInterval(() => {
    currentValue += increment;
    if (currentValue >= finalValue) {
      element.textContent = finalValue;
      clearInterval(interval);
    } else {
      element.textContent = currentValue;
    }
  }, 50);
}

initStatsAnimation();

// ========== 9. Smooth Page Load Animation ==========
window.addEventListener('load', function() {
  document.body.style.opacity = '1';
  
  // Add fade-in animation to elements
  const elements = document.querySelectorAll('section, .card, .facility-card, .faculty-card');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.animation = `slideInUp 0.6s ease forwards`;
    el.style.animationDelay = `${index * 0.05}s`;
  });
});

// Add animation keyframes
const animationStyle = document.createElement('style');
animationStyle.textContent = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  body {
    opacity: 0;
    transition: opacity 0.3s ease;
  }
`;
document.head.appendChild(animationStyle);

// ========== 10. Dark Mode Toggle (Optional) ==========
function initDarkModeToggle() {
  const darkModeBtn = document.createElement('button');
  darkModeBtn.className = 'dark-mode-toggle';
  darkModeBtn.innerHTML = '🌙';
  darkModeBtn.title = 'Toggle dark mode';
  darkModeBtn.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    width: 45px;
    height: 45px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.3rem;
    z-index: 998;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
  `;

  document.body.appendChild(darkModeBtn);

  // Check for saved preference
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  if (isDarkMode) {
    enableDarkMode();
    darkModeBtn.innerHTML = '☀️';
  }

  darkModeBtn.addEventListener('click', function() {
    if (document.body.classList.contains('dark-mode')) {
      disableDarkMode();
      darkModeBtn.innerHTML = '🌙';
      localStorage.setItem('darkMode', 'false');
    } else {
      enableDarkMode();
      darkModeBtn.innerHTML = '☀️';
      localStorage.setItem('darkMode', 'true');
    }
  });
}

function enableDarkMode() {
  document.body.classList.add('dark-mode');
  const style = document.createElement('style');
  style.id = 'dark-mode-styles';
  style.textContent = `
    body.dark-mode {
      background-color: #1a202c;
      color: #e2e8f0;
    }

    body.dark-mode .site-header,
    body.dark-mode .form-card,
    body.dark-mode .card,
    body.dark-mode .facility-card,
    body.dark-mode .faculty-card {
      background-color: #2d3748;
      color: #e2e8f0;
    }

    body.dark-mode .section.alt-bg {
      background-color: #1a202c;
    }

    body.dark-mode a {
      color: #63b3ed;
    }

    body.dark-mode h1, body.dark-mode h2, body.dark-mode h3, body.dark-mode h4 {
      color: #e2e8f0;
    }

    body.dark-mode .principal-message,
    body.dark-mode .site-footer {
      background-color: #1a202c;
    }

    body.dark-mode input,
    body.dark-mode textarea,
    body.dark-mode select {
      background-color: #4a5568;
      color: #e2e8f0;
      border-color: #718096;
    }
  `;
  document.head.appendChild(style);
}

function disableDarkMode() {
  document.body.classList.remove('dark-mode');
  const darkStyles = document.getElementById('dark-mode-styles');
  if (darkStyles) darkStyles.remove();
}

// initDarkModeToggle(); // Uncomment to enable dark mode toggle

// ========== 11. Performance Optimization - Debounce Scroll ==========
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

const debouncedScroll = debounce(() => {
  updateActiveNav();
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ========== 12. Print Optimization ==========
window.addEventListener('beforeprint', function() {
  document.querySelectorAll('.site-header, .site-footer, .nav-toggle, .scroll-to-top').forEach(el => {
    el.style.display = 'none';
  });
});

window.addEventListener('afterprint', function() {
  document.querySelectorAll('.site-header, .site-footer, .nav-toggle, .scroll-to-top').forEach(el => {
    el.style.display = '';
  });
});

console.log('Professional Website Scripts Loaded Successfully! ✓');
