// Mobile Menu Toggle Handler
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = mobileMenuButton.querySelector('ion-icon');

// Toggle menu when button is clicked
mobileMenuButton.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  
  if (isOpen) {
    // Close menu
    mobileMenu.classList.add('hidden');
    menuIcon.setAttribute('name', 'menu');
  } else {
    // Open menu
    mobileMenu.classList.remove('hidden');
    menuIcon.setAttribute('name', 'close');
  }
});

// Close menu when a link is clicked
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIcon.setAttribute('name', 'menu');
  });
});