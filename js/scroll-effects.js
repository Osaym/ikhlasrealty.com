// Back to Top Button
const backToTopButton = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopButton.classList.remove('opacity-0', 'pointer-events-none');
    backToTopButton.classList.add('opacity-100');
  } else {
    backToTopButton.classList.add('opacity-0', 'pointer-events-none');
    backToTopButton.classList.remove('opacity-100');
  }
});

backToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Scroll Progress Bar
const scrollProgress = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (window.pageYOffset / windowHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
});

// Animated Counter for Stats
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statItems = entry.target.querySelectorAll('.stat-item');
      statItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('visible');
          const counter = item.querySelector('[data-target]');
          const target = parseInt(counter.getAttribute('data-target'));
          animateCounter(counter, target);
        }, index * 200);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// Observe stats section
document.addEventListener('DOMContentLoaded', () => {
  const statsSection = document.querySelector('.stat-item')?.closest('section');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }
});

// Smooth scroll with offset for fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Smooth parallax effect for hero section (desktop only, optimized)
if (window.innerWidth >= 1024) {
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('#home');
        
        if (hero && scrolled < window.innerHeight) {
          // Subtle parallax effect on the overlay content only
          const heroContent = hero.querySelector('.container');
          if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
          }
        }
        
        ticking = false;
      });
      
      ticking = true;
    }
  });
}

// Enhanced iframe scrolling for mobile
document.addEventListener('DOMContentLoaded', () => {
  const iframeWrapper = document.querySelector('.iframe-wrapper');
  const iframe = document.querySelector('#listings iframe');
  
  if (iframeWrapper && iframe) {
    // Enable pointer events on the iframe
    iframe.style.pointerEvents = 'auto';
    
    // Allow page scroll when user reaches bottom of iframe wrapper
    iframeWrapper.addEventListener('scroll', () => {
      const isAtBottom = iframeWrapper.scrollTop + iframeWrapper.clientHeight >= iframeWrapper.scrollHeight - 10;
      const isAtTop = iframeWrapper.scrollTop === 0;
      
      if (isAtBottom) {
        // User reached bottom - allow page to scroll
        iframeWrapper.style.overflowY = 'visible';
        document.body.style.overscrollBehavior = 'auto';
      } else if (isAtTop) {
        // User back at top - re-enable iframe scroll if needed
        iframeWrapper.style.overflowY = 'auto';
      }
    }, { passive: true });
    
    // Detect wheel events for better scroll momentum
    iframeWrapper.addEventListener('wheel', (e) => {
      const isAtBottom = iframeWrapper.scrollTop + iframeWrapper.clientHeight >= iframeWrapper.scrollHeight - 10;
      const isAtTop = iframeWrapper.scrollTop === 0;
      
      // If scrolling down at bottom or up at top, allow page scroll
      if ((isAtBottom && e.deltaY > 0) || (isAtTop && e.deltaY < 0)) {
        e.preventDefault();
        window.scrollBy(0, e.deltaY);
      }
    }, { passive: false });
  }
});

