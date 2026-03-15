const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav__list');
const navLinks = document.querySelectorAll('.nav__link');

navToggle?.addEventListener('click', () => {
  navList.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
  });
});

// Smooth scroll for in-page links
const internalLinks = document.querySelectorAll('a[href^="#"]');
internalLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Fake form submission handling
const contactForm = document.getElementById('contactForm');
const formFeedback = document.querySelector('.form-feedback');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!formFeedback) return;

  formFeedback.textContent = 'Sending message...';
  setTimeout(() => {
    formFeedback.textContent = 'Thank you! Your message has been sent.';
    contactForm.reset();
  }, 900);
});

// ---------- Cursor sparkle + animated starry background ----------
(function () {
  const starOverlay = document.createElement('div');
  starOverlay.className = 'star-overlay';
  document.body.prepend(starOverlay);

  const cursorStar = document.createElement('div');
  cursorStar.className = 'cursor-star';
  document.body.appendChild(cursorStar);

  const state = {
    targetX: window.innerWidth / 2,
    targetY: window.innerHeight / 2,
    currentX: window.innerWidth / 2,
    currentY: window.innerHeight / 2,
  };

  function createBackgroundStars(count = 70) {
    for (let i = 0; i < count; i += 1) {
      const star = document.createElement('div');
      star.className = 'bg-star';
      const size = 1 + Math.random() * 2;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.animationDuration = `${4 + Math.random() * 6}s`;
      star.style.animationDelay = `${-Math.random() * 8}s`;
      starOverlay.appendChild(star);
    }
  }

  function createSpark(x, y) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    const offsetX = (Math.random() - 0.5) * 24;
    const offsetY = (Math.random() - 0.5) * 24;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty('--spark-x', `${offsetX}px`);
    spark.style.setProperty('--spark-y', `${offsetY}px`);
    starOverlay.appendChild(spark);

    setTimeout(() => {
      spark.remove();
    }, 900);
  }

  function updateCursor() {
    state.currentX += (state.targetX - state.currentX) * 0.18;
    state.currentY += (state.targetY - state.currentY) * 0.18;
    cursorStar.style.transform = `translate3d(${state.currentX}px, ${state.currentY}px, 0)`;
    requestAnimationFrame(updateCursor);
  }

  window.addEventListener('mousemove', (event) => {
    state.targetX = event.clientX;
    state.targetY = event.clientY;
    createSpark(event.clientX, event.clientY);
  });

  createBackgroundStars(70);
  requestAnimationFrame(updateCursor);
})();
