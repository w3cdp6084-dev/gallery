/**
 * Interface Craft - Interactive Scripts
 * Adds animations and interactivity to the site
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  initSmoothScroll();
  initHeaderScroll();
  initCardTilt();
  initScrollAnimations();
  initFAQAnimations();
});

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Header background change on scroll
 */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScroll = 0;
  const scrollThreshold = 50;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > scrollThreshold) {
      header.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
      header.style.background = 'rgba(10, 10, 10, 0.8)';
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/**
 * Interactive card tilt effect
 */
function initCardTilt() {
  const cards = document.querySelectorAll('[data-tilt]');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

/**
 * Scroll-triggered fade-in animations
 */
function initScrollAnimations() {
  // Elements to animate
  const animatedSelectors = [
    '.philosophy-item',
    '.collection-card',
    '.audience-card',
    '.pricing-card',
    '.testimonial-quote',
    '.faq-item',
    '.about-content'
  ];

  const elements = document.querySelectorAll(animatedSelectors.join(', '));

  // Add fade-in class to elements
  elements.forEach(el => {
    el.classList.add('fade-in');
  });

  // Create intersection observer
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements
  elements.forEach(el => observer.observe(el));

  // Stagger animation for grid items
  const staggerContainers = [
    { selector: '.philosophy-grid', items: '.philosophy-item' },
    { selector: '.collections-grid', items: '.collection-card' },
    { selector: '.audience-grid', items: '.audience-card' }
  ];

  staggerContainers.forEach(container => {
    const containerEl = document.querySelector(container.selector);
    if (!containerEl) return;

    const items = containerEl.querySelectorAll(container.items);
    items.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.1}s`;
    });
  });
}

/**
 * FAQ accordion enhancements
 */
function initFAQAnimations() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const summary = item.querySelector('summary');
    const answer = item.querySelector('.faq-answer');

    if (!summary || !answer) return;

    // Set initial state
    answer.style.maxHeight = '0';
    answer.style.overflow = 'hidden';
    answer.style.transition = 'max-height 0.3s ease, padding 0.3s ease';

    summary.addEventListener('click', (e) => {
      e.preventDefault();

      const isOpen = item.hasAttribute('open');

      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.hasAttribute('open')) {
          otherItem.removeAttribute('open');
          const otherAnswer = otherItem.querySelector('.faq-answer');
          if (otherAnswer) {
            otherAnswer.style.maxHeight = '0';
            otherAnswer.style.paddingBottom = '0';
          }
        }
      });

      // Toggle current item
      if (isOpen) {
        answer.style.maxHeight = '0';
        answer.style.paddingBottom = '0';
        setTimeout(() => {
          item.removeAttribute('open');
        }, 300);
      } else {
        item.setAttribute('open', '');
        answer.style.maxHeight = answer.scrollHeight + 32 + 'px';
        answer.style.paddingBottom = '1.5rem';
      }
    });
  });
}

/**
 * Parallax effect for hero section (subtle)
 */
function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;

    if (scrolled < window.innerHeight) {
      hero.style.transform = `translateY(${rate}px)`;
    }
  }, { passive: true });
}

/**
 * Button hover ripple effect
 */
function initButtonRipple() {
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        left: ${x}px;
        top: ${y}px;
        width: 100px;
        height: 100px;
        margin-left: -50px;
        margin-top: -50px;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple keyframes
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

// Initialize additional effects
document.addEventListener('DOMContentLoaded', () => {
  initButtonRipple();
});

/**
 * Typing effect for hero title (optional, disabled by default)
 */
function initTypingEffect() {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;

  const text = heroTitle.innerHTML;
  heroTitle.innerHTML = '';
  heroTitle.style.opacity = '1';

  let i = 0;
  const speed = 30;

  function typeWriter() {
    if (i < text.length) {
      heroTitle.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    }
  }

  typeWriter();
}

/**
 * Number counter animation for pricing
 */
function initPriceCounter() {
  const priceValue = document.querySelector('.pricing-value');
  if (!priceValue) return;

  const targetValue = parseInt(priceValue.textContent, 10);
  const duration = 1000;
  const startTime = performance.now();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateValue();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(priceValue);

  function animateValue() {
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      const currentValue = Math.round(easeProgress * targetValue);

      priceValue.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }
}

// Initialize price counter
document.addEventListener('DOMContentLoaded', () => {
  initPriceCounter();
});
