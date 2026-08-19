/**
 * Aurelio Doetsch Portfolio Website - Interactive Script
 * Handles:
 * 1. Dark/Light Theme toggling with local storage preservation
 * 2. Interactive Career Timeline tab switching
 * 3. Simulated Contact Form validation and success feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initExperienceTabs();
});

// --- Theme Management ---
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Check for saved theme preference, otherwise default to system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);

  // Toggle theme on button click
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// --- Interactive Career Timeline Tabs ---
function initExperienceTabs() {
  const tabs = document.querySelectorAll('.category-tab');
  const groups = document.querySelectorAll('.timeline-content-group');

  if (tabs.length === 0 || groups.length === 0) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');

      // Get category target
      const categoryTarget = tab.getAttribute('data-category');

      // Hide all groups and display targeted group
      groups.forEach(group => {
        if (group.id === categoryTarget) {
          group.classList.add('active');
        } else {
          group.classList.remove('active');
        }
      });
    });
  });
}

// --- Contact Form Submission Simulation ---
function handleFormSubmit() {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const successMsg = document.getElementById('successMsg');
  const contactForm = document.getElementById('contactForm');

  if (!nameInput || !emailInput || !messageInput || !successMsg) return;

  // Display the success banner
  successMsg.style.display = 'flex';
  
  // Clear the inputs
  if (contactForm) {
    contactForm.reset();
  }

  // Smooth scroll up to success banner if it's out of view
  successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Hide the success banner after 6 seconds
  setTimeout(() => {
    successMsg.style.display = 'none';
  }, 6000);
}
