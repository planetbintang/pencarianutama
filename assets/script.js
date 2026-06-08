// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.classList.remove('active');
        });
        this.classList.add('active');
      }
    }
  });
});

// Copy code blocks
document.querySelectorAll('.code-block').forEach(block => {
  const copyBtn = document.createElement('button');
  copyBtn.textContent = '📋 Copy';
  copyBtn.className = 'copy-btn';
  copyBtn.style.cssText = 'position: absolute; top: 5px; right: 5px; background: #667eea; color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 4px; cursor: pointer; font-size: 0.8rem;';
  copyBtn.addEventListener('click', function() {
    const text = block.textContent;
    navigator.clipboard.writeText(text).then(() => {
      copyBtn.textContent = '✅ Copied!';
      setTimeout(() => { copyBtn.textContent = '📋 Copy'; }, 2000);
    });
  });
  block.style.position = 'relative';
  block.appendChild(copyBtn);
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });
}

// Analytics
console.log('🚀 Kernel Launcher Documentation Site');
console.log('📍 GitHub: https://github.com/digitalmediaindonesia/pencarianutama');
console.log('✨ Status: Ready for development!');

// Service Worker registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/pencarianutama/sw.js').catch(() => {
      console.log('Service Worker not available');
    });
  });
}

// Intersection Observer for animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .domain-card').forEach(el => {
  observer.observe(el);
});
