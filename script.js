const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
menu?.addEventListener('click', () => {
  const open = nav.style.display === 'flex';
  nav.style.display = open ? '' : 'flex';
  menu.setAttribute('aria-expanded', String(!open));
  menu.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
});
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  nav.style.display = '';
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Open navigation');
}));

const revealElements = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  document.querySelectorAll('.about-grid, .skills-layout, .service-grid, .work-grid, .process-grid').forEach(group => {
    group.querySelectorAll('.reveal').forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`);
    });
  });

  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(el => observer.observe(el));
} else {
  revealElements.forEach(el => el.classList.add('visible'));
}

document.getElementById('year').textContent = new Date().getFullYear();

document.addEventListener('mousemove', (e) => {
  const visual = document.querySelector('.hero-visual');
  if (!visual || window.innerWidth < 800) return;
  const x = (e.clientX / window.innerWidth - .5) * 10;
  const y = (e.clientY / window.innerHeight - .5) * 10;
  visual.style.transform = `translate(${x}px, ${y}px)`;
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

const contactForm = document.querySelector('.contact-form');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const body = [
    `Name: ${formData.get('name')}`,
    `Email: ${formData.get('email')}`,
    `Phone: ${formData.get('phone') || 'Not provided'}`,
    `Service: ${formData.get('service')}`,
    '',
    'Message:',
    formData.get('message')
  ].join('\n');
  const subject = `Portfolio enquiry: ${formData.get('service')}`;
  window.location.href = `mailto:mkawnain7@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const projectDialog = document.querySelector('.project-dialog');
if (projectDialog && typeof projectDialog.showModal === 'function') {
  const dialogTitle = projectDialog.querySelector('#project-dialog-title');
  const dialogCategory = projectDialog.querySelector('.project-dialog-category');
  const dialogDescription = projectDialog.querySelector('.project-dialog-description');
  const dialogResult = projectDialog.querySelector('.project-dialog-result');
  const dialogImage = projectDialog.querySelector('.project-dialog-image');
  const closeButton = projectDialog.querySelector('.project-dialog-close');

  document.querySelectorAll('.project-open').forEach(button => {
    button.addEventListener('click', () => {
      const project = button.closest('.project');
      if (!project || !dialogTitle || !dialogCategory || !dialogDescription || !dialogResult || !dialogImage) return;

      dialogTitle.textContent = project.querySelector('h3')?.textContent ?? '';
      dialogCategory.textContent = project.querySelector('.project-top b')?.textContent ?? '';
      dialogDescription.textContent = project.querySelector(':scope > p')?.textContent ?? '';
      dialogResult.textContent = project.querySelector('.project-result')?.textContent ?? '';

      const image = project.querySelector('.project-image');
      dialogImage.hidden = !image;
      if (image) {
        dialogImage.src = image.getAttribute('src');
        dialogImage.alt = image.alt;
      } else {
        dialogImage.removeAttribute('src');
        dialogImage.alt = '';
      }

      projectDialog.showModal();
    });
  });

  closeButton?.addEventListener('click', () => projectDialog.close());
  projectDialog.addEventListener('click', event => {
    if (event.target === projectDialog) projectDialog.close();
  });
}
