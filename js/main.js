// ===== RIVARO - Main JS =====

const COOKIE_CONSENT_NAME = 'rivaro_cookie_consent';
const COOKIE_CONSENT_MAX_AGE = 60 * 60 * 24;

function getCookie(name) {
  const prefix = `${encodeURIComponent(name)}=`;
  const cookie = document.cookie
    .split('; ')
    .find(item => item.startsWith(prefix));

  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null;
}

function setCookieConsent(value) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${encodeURIComponent(COOKIE_CONSENT_NAME)}=${encodeURIComponent(value)}; Max-Age=${COOKIE_CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

function initCookieBanner() {
  if (getCookie(COOKIE_CONSENT_NAME)) return;

  const banner = document.createElement('aside');
  banner.className = 'cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-live', 'polite');
  banner.setAttribute('aria-label', 'Налаштування Cookie');
  banner.innerHTML = `
    <div class="cookie-banner__content">
      <div class="cookie-banner__text">
        <strong>Ми використовуємо Cookie</strong>
        <p>Cookie допомагають сайту працювати стабільно та покращувати Ваш досвід. Ваш вибір зберігатиметься протягом 1 дня.</p>
      </div>
      <div class="cookie-banner__actions">
        <a class="cookie-banner__link" href="cookie-policy.html">Прочитати про Cookie</a>
        <button class="cookie-banner__button cookie-banner__button--reject" type="button" data-cookie-choice="rejected">Відхилити</button>
        <button class="cookie-banner__button cookie-banner__button--accept" type="button" data-cookie-choice="accepted">Погодити</button>
      </div>
    </div>`;

  banner.querySelectorAll('[data-cookie-choice]').forEach(button => {
    button.addEventListener('click', () => {
      setCookieConsent(button.dataset.cookieChoice);
      banner.classList.add('cookie-banner--closing');
      window.setTimeout(() => banner.remove(), 220);
    });
  });

  document.body.appendChild(banner);
  window.requestAnimationFrame(() => banner.classList.add('cookie-banner--visible'));
}

document.addEventListener('DOMContentLoaded', function () {
  initCookieBanner();

  // Back to top
  const btn = document.getElementById('backToTop');
  if (btn) {
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Burger menu
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Skill bars animation
  const skillFills = document.querySelectorAll('.skill-fill');
  if (skillFills.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.width;
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });

    skillFills.forEach(el => {
      const w = el.style.width;
      el.style.width = '0';
      el.dataset.width = w;
      observer.observe(el);
    });
  }

  // Counter animation
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const target = +e.target.dataset.target;
          let current = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            e.target.textContent = Math.floor(current).toLocaleString();
          }, 25);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
  }

});
