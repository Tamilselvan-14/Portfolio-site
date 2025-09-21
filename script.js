document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const reveals = document.querySelectorAll('.reveal');
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('projModal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalLink = document.getElementById('modalLink');
    const modalClose = document.getElementById('modalClose');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const copyEmail = document.getElementById('copyEmail');
    const copyEmail2 = document.getElementById('copyEmail2');
    const contactForm = document.getElementById('contactForm');
    const yearEl = document.getElementById('year');
  
    // Mobile nav toggle
    navToggle?.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  
    // Smooth scroll and close mobile nav after click
    navLinkItems.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        navLinks.classList.remove('open');
      });
    });
  
    // Reveal on scroll using IntersectionObserver if available
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
  
      reveals.forEach(r => obs.observe(r));
    } else {
      // fallback
      reveals.forEach(r => r.classList.add('visible'));
    }
  
    // Project modal open
    projectCards.forEach(card => {
      card.addEventListener('click', () => {
        modalImg.src = card.dataset.img || '';
        modalTitle.textContent = card.dataset.title || 'Project';
        modalDesc.textContent = card.dataset.desc || '';
        modalLink.href = card.dataset.link || '#';
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });
  
    // Close modal
    function closeModal() {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    modalClose.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal(); });
  
    // Copy email buttons
    async function copyToClipboard(text, btn) {
      try {
        await navigator.clipboard.writeText(text);
        const old = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = old, 1400);
      } catch {
        alert('Copy failed. Email: ' + text);
      }
    }
    copyEmail?.addEventListener('click', () => copyToClipboard('tamilselvant1408@gmail.com', copyEmail));
    copyEmail2?.addEventListener('click', () => copyToClipboard('tamilselvant1408@gmail.com', copyEmail2));
  
    // Contact form: mailto fallback (opens user's default mail client)
    contactForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        alert('Please fill all fields before sending.');
        return;
      }
      const subject = encodeURIComponent(`Portfolio: Message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      // Opens default mail client
      window.location.href = `mailto:tamilselvant1408@gmail.com?subject=${subject}&body=${body}`;
    });
  
    // Set footer year
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
  