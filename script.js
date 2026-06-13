/* 
 * script.js
 * Prabal Pratap Singh Chouhan - Version 2.0 Refined Portfolio Logic
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Particle System (Canvas Background)
  // ==========================================
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let particleColor = 'rgba(143, 174, 219, 0.08)'; // Silver-blue accent particles with alpha in dark mode
  let lineColor = 'rgba(143, 174, 219, 0.03)';

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around bounds
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.fillStyle = particleColor;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor(window.innerWidth / 15), 80);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }
  initParticles();

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      
      // Connect close particles with lines
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 100) {
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // Theme support update for particles
  function updateParticleThemeColors(isLight) {
    if (isLight) {
      particleColor = 'rgba(94, 129, 172, 0.08)'; // Subtle light theme accent particles
      lineColor = 'rgba(94, 129, 172, 0.03)';
    } else {
      particleColor = 'rgba(143, 174, 219, 0.08)'; // Silver-blue particles for dark theme
      lineColor = 'rgba(143, 174, 219, 0.03)';
    }
  }


  // (Terminal and rotating features removed in Monochrome V2.0 edition)


  // ==========================================
  // 4. Tab Controllers (Resume & Projects)
  // ==========================================
  
  // Recruiter Resume tabs
  const resumeTabs = document.querySelectorAll('.resume-tab');
  const resumePanes = document.querySelectorAll('.resume-pane');

  resumeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');
      
      resumeTabs.forEach(btn => btn.classList.remove('active'));
      resumePanes.forEach(pane => pane.classList.remove('active'));
      
      tab.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // Project detail tabs (supporting all four case studies)
  const projectTabBtns = document.querySelectorAll('.project-tab-btn');

  projectTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const paneTarget = btn.getAttribute('data-pane');

      // Unselect only tabs in the same project card
      const parentCard = btn.closest('.project-card');
      const siblings = parentCard.querySelectorAll('.project-tab-btn');
      const subPanes = parentCard.querySelectorAll('.project-pane');

      siblings.forEach(s => s.classList.remove('active'));
      subPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(paneTarget).classList.add('active');
    });
  });


  // ==========================================
  // 5. Scroll Reveals & Numeric Counters
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal-element');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Trigger metrics numeric counters
  let metricsAnimated = false;
  function animateMetrics() {
    if (metricsAnimated) return;
    metricsAnimated = true;

    const counterElements = document.querySelectorAll('.metric-number');
    
    counterElements.forEach(el => {
      const targetVal = parseInt(el.getAttribute('data-target'), 10);
      let currentVal = 0;
      const duration = 1500; // 1.5 seconds
      const steps = 60;
      const stepDuration = duration / steps;
      const increment = targetVal / steps;

      const timer = setInterval(() => {
        currentVal += increment;
        if (currentVal >= targetVal) {
          el.textContent = targetVal + "+";
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(currentVal) + "+";
        }
      }, stepDuration);
    });
  }

  // Watch metrics wrapper directly for reveals
  const metricsSection = document.getElementById('highlights');
  if (metricsSection) {
    const metricsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateMetrics();
      }
    }, { threshold: 0.2 });
    metricsObserver.observe(metricsSection);
  }


  // ==========================================
  // 6. Theme Toggling (Light / Dark Mode)
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';

  // Apply initial theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
  updateParticleThemeColors(savedTheme === 'light');

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
      updateParticleThemeColors(newTheme === 'light');
      initParticles(); // Reinitialize particles
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector('i');
    if (theme === 'light') {
      icon.className = 'fa-solid fa-sun';
    } else {
      icon.className = 'fa-solid fa-moon';
    }
  }


  // ==========================================
  // 7. Clipboard Copy Functionality
  // ==========================================
  const copyBtns = document.querySelectorAll('.copy-btn[data-copy]');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      
      navigator.clipboard.writeText(textToCopy).then(() => {
        const icon = btn.querySelector('i');
        const originalClass = icon.className;
        
        icon.className = 'fa-solid fa-check';
        icon.style.color = 'var(--success)';
        
        setTimeout(() => {
          icon.className = originalClass;
          icon.style.color = '';
        }, 1500);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    });
  });


  // ==========================================
  // 8. Nav Link Highlight on Scroll (Scrollspy)
  // ==========================================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentSection = '';
    const scrollPos = window.scrollY + 100; // offset for navbar height

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

});
