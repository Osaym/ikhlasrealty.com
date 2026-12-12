// Main site behavior script
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('mobile-menu-icon');

const menuSvg = '<path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/>';
const closeSvg = '<path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6l-12 12"/>';

if (mobileMenuButton && mobileMenu && menuIcon) {
  mobileMenuButton.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');

    if (isOpen) {
      mobileMenu.classList.add('hidden');
      menuIcon.innerHTML = menuSvg;
    } else {
      mobileMenu.classList.remove('hidden');
      menuIcon.innerHTML = closeSvg;
    }
  });

  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIcon.innerHTML = menuSvg;
    });
  });
}

const animateCounter = (element, target, duration = 2000) => {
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
};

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

window.addEventListener('DOMContentLoaded', () => {
  const currentYear = new Date().getFullYear();
  const footerYear = document.querySelector('#footer-year');
  if (footerYear) {
    footerYear.textContent = currentYear;
  }

  const revealElements = document.querySelectorAll('[data-reveal]');
  if (revealElements.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      revealElements.forEach(el => revealObserver.observe(el));
    } else {
      revealElements.forEach(el => el.classList.add('is-visible'));
    }
  }

  const statsSection = document.querySelector('.stat-item')?.closest('section');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  const iframeWrapper = document.querySelector('.iframe-wrapper');
  const iframe = document.querySelector('#listings iframe');
  if (iframeWrapper && iframe) {
    iframe.style.pointerEvents = 'auto';

    iframeWrapper.addEventListener('scroll', () => {
      const isAtBottom = iframeWrapper.scrollTop + iframeWrapper.clientHeight >= iframeWrapper.scrollHeight - 10;
      const isAtTop = iframeWrapper.scrollTop === 0;

      if (isAtBottom) {
        iframeWrapper.style.overflowY = 'visible';
        document.body.style.overscrollBehavior = 'auto';
      } else if (isAtTop) {
        iframeWrapper.style.overflowY = 'auto';
      }
    }, { passive: true });

    iframeWrapper.addEventListener('wheel', (e) => {
      const isAtBottom = iframeWrapper.scrollTop + iframeWrapper.clientHeight >= iframeWrapper.scrollHeight - 10;
      const isAtTop = iframeWrapper.scrollTop === 0;

      if ((isAtBottom && e.deltaY > 0) || (isAtTop && e.deltaY < 0)) {
        e.preventDefault();
        window.scrollBy(0, e.deltaY);
      }
    }, { passive: false });
  }

  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');
  let feedbackTimeout;

  if (contactForm && feedback) {
    const showFeedback = (text, colorClass) => {
      clearTimeout(feedbackTimeout);
      feedback.textContent = text;
      feedback.classList.remove('hidden', 'text-red-300', 'text-green-300');
      feedback.classList.add(colorClass);
      feedback.classList.remove('hidden');

      feedbackTimeout = setTimeout(() => {
        feedback.classList.add('hidden');
      }, 10000);
    };

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        showFeedback('Please fill in your name, email, and message to continue.', 'text-red-300');
        return;
      }

      const subject = `Website Inquiry from ${name}`;
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        '',
        'Message:',
        message,
        '',
        '-- Sent from IkhlasRealty.com'
      ].filter(Boolean).join('\n');

      const mailtoLink = `mailto:ikhlashussain@live.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoLink;

      showFeedback('Your message is being prepared in your email app.', 'text-green-300');
    });
  }
});
