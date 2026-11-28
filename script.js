const glow = document.querySelector('.mouse-glow');

if (glow && window.matchMedia('(pointer:fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

const heroArt = document.querySelector('.hero-art');

if (heroArt && window.matchMedia('(pointer:fine)').matches) {
  heroArt.addEventListener('mousemove', (e) => {
    const r = heroArt.getBoundingClientRect();

    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;

    heroArt.style.transform =
      `rotateX(${y * -3}deg) rotateY(${x * 4}deg)`;
  });

  heroArt.addEventListener('mouseleave', () => {
    heroArt.style.transform = '';
  });
}

const menu = document.querySelector('.menu');
const mobile = document.querySelector('.mobile-menu');

if (menu && mobile) {
  menu.addEventListener('click', () => {
    mobile.classList.toggle('open');
  });

  mobile.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobile.classList.remove('open');
    });
  });
}

const canvas = document.getElementById('stars');

if (canvas) {
  const ctx = canvas.getContext('2d', {
    alpha: true,
    desynchronized: true
  });

  let stars = [];

  function resizeStars() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.floor(innerWidth * dpr);
    canvas.height = Math.floor(innerHeight * dpr);

    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Less stars on phones = better performance
    const count = innerWidth < 768 ? 45 : 100;

    stars = Array.from({ length: count }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.1 + 0.2,
      a: Math.random() * 0.55 + 0.1,
      v: Math.random() * 0.25 + 0.03
    }));
  }

  function drawStars() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (const s of stars) {
      s.y += s.v;

      if (s.y > innerHeight) {
        s.y = -2;
        s.x = Math.random() * innerWidth;
      }

      ctx.fillStyle = `rgba(0,245,255,${s.a})`;
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }

    requestAnimationFrame(drawStars);
  }

  resizeStars();
  window.addEventListener('resize', resizeStars, { passive: true });
  drawStars();
}

const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        reveal.unobserve(entry.target);
      }
    });

if (glow && window.matchMedia('(pointer:fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

const heroArt = document.querySelector('.hero-art');

if (heroArt && window.matchMedia('(pointer:fine)').matches) {
  heroArt.addEventListener('mousemove', (e) => {
    const r = heroArt.getBoundingClientRect();

    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;

    heroArt.style.transform =
      `rotateX(${y * -3}deg) rotateY(${x * 4}deg)`;
  });

  heroArt.addEventListener('mouseleave', () => {
    heroArt.style.transform = '';
  });
}

const menu = document.querySelector('.menu');
const mobile = document.querySelector('.mobile-menu');

if (menu && mobile) {
  menu.addEventListener('click', () => {
    mobile.classList.toggle('open');
  });

  mobile.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobile.classList.remove('open');
    });
  });
}

const canvas = document.getElementById('stars');

if (canvas) {
  const ctx = canvas.getContext('2d', {
    alpha: true,
    desynchronized: true
  });

  let stars = [];

  function resizeStars() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.floor(innerWidth * dpr);
    canvas.height = Math.floor(innerHeight * dpr);

    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Less stars on phones = better performance
    const count = innerWidth < 768 ? 45 : 100;

    stars = Array.from({ length: count }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.1 + 0.2,
      a: Math.random() * 0.55 + 0.1,
      v: Math.random() * 0.25 + 0.03
    }));
  }

  function drawStars() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (const s of stars) {
      s.y += s.v;

      if (s.y > innerHeight) {
        s.y = -2;
        s.x = Math.random() * innerWidth;
      }

      ctx.fillStyle = `rgba(0,245,255,${s.a})`;
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }

    requestAnimationFrame(drawStars);
  }

  resizeStars();
  window.addEventListener('resize', resizeStars, { passive: true });
  drawStars();
}

const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        reveal.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  }
);

document
  .querySelectorAll(
    '.project, .feature-grid article, .skill, .terminal, .contact-list a'
  )
  .forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${(index % 6) * 50}ms`;
    reveal.observe(element);
  });

document.body.classList.remove('loading');
document.body.classList.add('loaded');

const loader = document.getElementById('loader');

if (loader) {
  loader.remove();
}

function openEmail(event) {
  event.preventDefault();

  const email = 'ra93381@gmail.com';

  const mailto =
    `mailto:${email}?subject=${encodeURIComponent('Contact from Ahmed Abo Rashed Portfolio')}`;

  const gmail =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}` +
    `&su=${encodeURIComponent('Contact from Ahmed Abo Rashed Portfolio')}`;

  let appOpened = false;

  const markOpened = () => {
    appOpened = true;
  };

  window.addEventListener('blur', markOpened, { once: true });

  window.location.href = mailto;

  setTimeout(() => {
    if (!appOpened && !document.hidden) {
      window.open(gmail, '_blank', 'noopener,noreferrer');
    }
  }, 1200);
}
// ===== LinkedIn link slot =====
// Ahmed: put your LinkedIn URL between the quotes and the LINKEDIN
// contact card will appear automatically. Example:
// const LINKEDIN_URL = "https://www.linkedin.com/in/your-name";
const LINKEDIN_URL = "";

const linkedinLink = document.getElementById('linkedin-link');

if (linkedinLink && LINKEDIN_URL) {
  linkedinLink.href = LINKEDIN_URL;
  linkedinLink.hidden = false;
}
