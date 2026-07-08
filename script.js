document.addEventListener('DOMContentLoaded', () => {
  // 1. Navigation scroll effect
  const nav = document.getElementById('nav-bar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');

  mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Rotate lines on toggle
    mobileMenuBtn.classList.toggle('open');
  });

  // Close menu when a link is clicked
  const navLinks = navMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileMenuBtn.classList.remove('open');
    });
  });

  // 3. Contact Form Submission
  const contactForm = document.getElementById('form-contact-msg');
  const statusFeedback = document.getElementById('form-status-feedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('inp-name').value.trim();
    const email = document.getElementById('inp-email').value.trim();
    const message = document.getElementById('inp-message').value.trim();

    if (!name || !email || !message) {
      showFeedback('Please fill out all fields.', 'error');
      return;
    }

    // Build the mailto link parameters
    const recipient = 'hmsheethal123@gmail.com';
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const emailBody = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}`
    );

    // Show visual feedback
    showFeedback('Launching your email client to send message...', 'success');

    // Trigger mailto link after a slight delay to allow feedback to be read
    setTimeout(() => {
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${emailBody}`;
      // Clear form
      contactForm.reset();
    }, 1000);
  });

  function showFeedback(text, type) {
    statusFeedback.textContent = text;
    statusFeedback.className = 'form-status ' + type;
    
    // Clear status message after 5 seconds
    setTimeout(() => {
      statusFeedback.textContent = '';
      statusFeedback.className = 'form-status';
    }, 5000);
  }
});
