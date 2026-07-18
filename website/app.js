(() => {
  const config = window.PITPILOT_CONFIG || {};
  const map = {
    kickstarter: config.KICKSTARTER_URL,
    shop: config.SHOP_URL,
    facebook: config.FACEBOOK_URL,
    instagram: config.INSTAGRAM_URL,
    youtube: config.YOUTUBE_URL,
    tiktok: config.TIKTOK_URL
  };
  document.querySelectorAll('[data-link]').forEach((link) => {
    const url = map[link.dataset.link];
    if (url) {
      link.href = url;
      if (/^https?:/.test(url)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
    } else {
      link.classList.add('is-hidden');
    }
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  const form = document.getElementById('early-access-form');
  const status = document.getElementById('form-status');
  if (!form) return;
  form.action = config.FORM_ENDPOINT || '';
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const endpoint = config.FORM_ENDPOINT || '';
    if (!endpoint || endpoint.includes('REPLACE_ME')) {
      status.textContent = 'Form setup is not finished yet. Email hello@getpitpilot.com to join early access.';
      status.style.color = '#b42318';
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Joining…';
    status.textContent = '';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Signup failed');
      form.reset();
      status.textContent = 'You’re in. Watch your inbox for PitPilot updates.';
      status.style.color = '#2e7d32';
      window.dataLayer?.push({ event: 'early_access_signup', source: 'homepage' });
    } catch (error) {
      status.textContent = 'We could not save your signup. Please email hello@getpitpilot.com.';
      status.style.color = '#b42318';
    } finally {
      button.disabled = false;
      button.textContent = 'Join early access';
    }
  });
})();
