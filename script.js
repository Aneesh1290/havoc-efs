// Havoc EFS — script.js
// Minor interactivity

// Smooth nav active state on scroll
document.addEventListener('DOMContentLoaded', () => {

  // Newsletter subscribe feedback
  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const btn = document.getElementById('btn-subscribe');
      if (input.value && input.value.includes('@')) {
        btn.textContent = '✓ Subscribed!';
        btn.style.background = '#27ae60';
        input.value = '';
        setTimeout(() => {
          btn.innerHTML = 'SUBSCRIBE NOW <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
          btn.style.background = '';
        }, 3000);
      }
    });
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }

  // Navbar link active on click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Scroll reveal (simple fade-in)
  const revealEls = document.querySelectorAll('.card-aviation, .card-racing, .why-item, .stat-item, .bottom-card, .event-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
  });

  // Contact Form Submission (Google Apps Script)
  const contactForm = document.getElementById('enquiry-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      
      const scriptURL = 'https://script.google.com/macros/s/AKfycbzQc4cMmNRjF0-yOPe7HB57cDinGfyVYogzm0zHtG-dUK2HKUnnm-9y-bphHGxCw05ScQ/exec'; // User will provide this URL
      const submitBtn = document.getElementById('submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const formMessage = document.getElementById('form-message');
      
      if (!scriptURL) {
        // Placeholder behavior until URL is provided
        submitBtn.disabled = true;
        
        setTimeout(() => {
          btnText.textContent = '✓ Submitted! (Test)';
          submitBtn.style.background = '#27ae60';
          contactForm.reset();
          
          setTimeout(() => {
            btnText.textContent = 'Submit Enquiry';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }, 3000);
        }, 1000);
        return;
      }
      
      // Actual submission
      btnText.textContent = 'Sending...';
      submitBtn.disabled = true;
      formMessage.textContent = '';
      
      const formData = new URLSearchParams(new FormData(contactForm));
      
      fetch(scriptURL, { method: 'POST', body: formData, mode: 'no-cors' })
        .then(response => {
          btnText.textContent = '✓ Submitted!';
          submitBtn.style.background = '#27ae60';
          contactForm.reset();
          
          setTimeout(() => {
            btnText.textContent = 'Submit Enquiry';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }, 3000);
        })
        .catch(error => {
          btnText.textContent = 'Submit Enquiry';
          submitBtn.disabled = false;
          formMessage.style.color = 'var(--red)';
          formMessage.textContent = "Oops! Something went wrong. Please try again.";
          console.error('Error!', error.message);
        });
    });
  }
  // Team Member Modal Interaction
  const teamProfiles = document.querySelectorAll('.team-profile');
  const modal = document.getElementById('team-modal');
  const modalClose = document.getElementById('team-modal-close');
  const modalImg = document.getElementById('team-modal-img');
  const modalName = document.getElementById('team-modal-name');
  const modalRole = document.getElementById('team-modal-role');
  const modalBio = document.getElementById('team-modal-bio');

  if (modal) {
    teamProfiles.forEach(profile => {
      profile.addEventListener('click', () => {
        const img = profile.querySelector('img').src;
        const name = profile.querySelector('.tp-name').innerText;
        const role = profile.querySelector('.tp-role').innerText;
        const bios = profile.querySelectorAll('p.tp-bio');
        
        modalImg.src = img;
        modalName.innerText = name;
        modalRole.innerText = role;
        
        modalBio.innerHTML = '';
        bios.forEach(bio => {
          const p = document.createElement('p');
          p.innerText = bio.innerText;
          modalBio.appendChild(p);
        });
        
        modal.style.display = 'flex';
      });
    });

    modalClose.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  }
});

