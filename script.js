// ============================================
// CV – Facundo Maldonado | script.js
// ============================================

// Fade-in animation on page load
document.addEventListener('DOMContentLoaded', () => {

  // Animate header
  const header = document.querySelector('.cv-header');
  if (header) {
    header.style.opacity = '0';
    header.style.transform = 'translateY(-12px)';
    header.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    requestAnimationFrame(() => {
      setTimeout(() => {
        header.style.opacity = '1';
        header.style.transform = 'translateY(0)';
      }, 60);
    });
  }

  // Staggered reveal for sections
  const sections = document.querySelectorAll('.section');
  sections.forEach((sec, i) => {
    sec.style.opacity = '0';
    sec.style.transform = 'translateY(10px)';
    sec.style.transition = `opacity 0.4s ease ${0.15 + i * 0.07}s, transform 0.4s ease ${0.15 + i * 0.07}s`;
    requestAnimationFrame(() => {
      setTimeout(() => {
        sec.style.opacity = '1';
        sec.style.transform = 'translateY(0)';
      }, 80);
    });
  });

  // Highlight job roles on hover
  const jobs = document.querySelectorAll('.job');
  jobs.forEach(job => {
    job.addEventListener('mouseenter', () => {
      job.style.background = '#f5f9ff';
      job.style.borderRadius = '4px';
      job.style.paddingLeft = '8px';
      job.style.marginLeft = '-8px';
      job.style.transition = 'all 0.2s ease';
    });
    job.addEventListener('mouseleave', () => {
      job.style.background = '';
      job.style.paddingLeft = '';
      job.style.marginLeft = '';
    });
  });

  // Current year footer note (optional enhancement)
  const year = new Date().getFullYear();
  console.log(`CV de Facundo Maldonado – cargado en ${year}`);
});
