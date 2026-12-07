/**
 * DeMac — Development and Digital Services
 * Main interactive functionality:
 * - Repeating hero typewriter with word-grouped bubble entrance & clean cut
 * - Dynamic copyright year
 * - Minimal mobile menu toggle
 * - Validated project form with Gmail compose + mailto + WhatsApp
 * - Crisp scroll reveals & back-to-top button
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroTypewriterBubble();
  initCurrentYear();
  initMobileNavigation();
  initContactForm();
  initScrollEffects();
});

/**
 * 0. Repeating Hero Typewriter + Bubble Effect (Word-grouped so words never collapse mid-line)
 */
function initHeroTypewriterBubble() {
  const targetEl = document.getElementById('hero-typewriter-target');
  if (!targetEl) return;

  const phrases = [
    'Build a Powerful Digital Presence.',
    'Your Vision. Our Digital Expertise.',
    'Design That Speaks. Technology That Works.'
  ];

  const typeSpeedMs = 46;
  const holdAfterCompleteMs = 1500;
  const pauseAfterCutMs = 280;

  let phraseIndex = 0;
  let charIndex = 0;
  let currentWordSpan = null;

  function startNewWordContainer() {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'type-word';
    targetEl.appendChild(wordSpan);
    currentWordSpan = wordSpan;
  }

  function appendBubbleChar(ch) {
    if (ch === ' ') {
      targetEl.appendChild(document.createTextNode(' '));
      currentWordSpan = null;
      return;
    }

    if (!currentWordSpan) {
      startNewWordContainer();
    }

    const span = document.createElement('span');
    span.className = 'type-char';
    span.textContent = ch;
    currentWordSpan.appendChild(span);
  }

  function step() {
    const currentPhrase = phrases[phraseIndex];

    if (charIndex < currentPhrase.length) {
      appendBubbleChar(currentPhrase[charIndex]);
      charIndex++;
      window.setTimeout(step, typeSpeedMs);
    } else {
      window.setTimeout(() => {
        targetEl.textContent = '';
        currentWordSpan = null;
        charIndex = 0;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(step, pauseAfterCutMs);
      }, holdAfterCompleteMs);
    }
  }

  step();
}

function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function initMobileNavigation() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function setMenuState(isOpen) {
    mobileMenu.classList.toggle('hidden', !isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
  }

  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    setMenuState(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      menuBtn.focus();
    }
  });
}

function initContactForm() {
  const form = document.getElementById('project-contact-form');
  if (!form) return;

  const nameInput = document.getElementById('client-name');
  const businessInput = document.getElementById('business-name');
  const contactInput = document.getElementById('client-contact');
  const serviceSelect = document.getElementById('service-select');
  const detailsInput = document.getElementById('project-details');

  const errorName = document.getElementById('error-name');
  const errorBusiness = document.getElementById('error-business');
  const errorContact = document.getElementById('error-contact');
  const errorDetails = document.getElementById('error-details');

  const statusBanner = document.getElementById('form-status-banner');
  const statusText = document.getElementById('form-status-text');
  const fallbackMailtoLink = document.getElementById('fallback-mailto-link');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const sendWhatsappBtn = document.getElementById('send-whatsapp-brief');

  const PRIMARY_EMAIL = 'akshitcreates9@gmail.com';
  const CC_EMAIL = 'akshbuilt@gmail.com';
  const WHATSAPP_NUMBER = '919262907745';

  let lastFormattedBrief = '';

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
      inputEl.classList.add('border-red-600');
      inputEl.setAttribute('aria-invalid', 'true');
    } else {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
      inputEl.classList.remove('border-red-600');
      inputEl.removeAttribute('aria-invalid');
    }
  }

  function validateForm() {
    let valid = true;

    if (nameInput.value.trim().length < 2) {
      setFieldError(nameInput, errorName, 'Please enter your name.');
      valid = false;
    } else {
      setFieldError(nameInput, errorName, '');
    }

    if (businessInput.value.trim().length < 2) {
      setFieldError(businessInput, errorBusiness, 'Please enter your business name.');
      valid = false;
    } else {
      setFieldError(businessInput, errorBusiness, '');
    }

    if (contactInput.value.trim().length < 5) {
      setFieldError(contactInput, errorContact, 'Please enter a valid phone number or email.');
      valid = false;
    } else {
      setFieldError(contactInput, errorContact, '');
    }

    if (detailsInput.value.trim().length < 10) {
      setFieldError(detailsInput, errorDetails, 'Please enter at least 10 characters describing your project.');
      valid = false;
    } else {
      setFieldError(detailsInput, errorDetails, '');
    }

    return valid;
  }

  function buildBriefPayload() {
    const nameVal = nameInput.value.trim();
    const businessVal = businessInput.value.trim();
    const contactVal = contactInput.value.trim();
    const serviceVal = serviceSelect.value;
    const detailsVal = detailsInput.value.trim();

    const subject = `Project Inquiry: ${serviceVal} — ${businessVal}`;
    const body = [
      `Hello DeMac Team,`,
      ``,
      `Name: ${nameVal}`,
      `Business: ${businessVal}`,
      `Contact: ${contactVal}`,
      `Service: ${serviceVal}`,
      ``,
      `Project Details:`,
      `${detailsVal}`,
      ``,
      `Sent from DeMac Website`
    ].join('\n');

    return { subject, body };
  }

  [
    [nameInput, errorName],
    [businessInput, errorBusiness],
    [contactInput, errorContact],
    [detailsInput, errorDetails]
  ].forEach(([inputEl, errEl]) => {
    inputEl.addEventListener('input', () => {
      if (!errEl.classList.contains('hidden')) {
        validateForm();
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const { subject, body } = buildBriefPayload();
    lastFormattedBrief = `Subject: ${subject}\n\n${body}`;

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(PRIMARY_EMAIL)}` +
      `&cc=${encodeURIComponent(CC_EMAIL)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const mailtoUrl =
      `mailto:${PRIMARY_EMAIL}?cc=${encodeURIComponent(CC_EMAIL)}` +
      `&subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    if (fallbackMailtoLink) {
      fallbackMailtoLink.href = mailtoUrl;
    }

    if (statusBanner && statusText) {
      statusText.textContent = `Opening Gmail compose for ${PRIMARY_EMAIL} (CC: ${CC_EMAIL}). Hit Send inside Gmail to submit your brief.`;
      statusBanner.classList.remove('hidden');
    }

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  });

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      if (!validateForm()) return;

      const { body } = buildBriefPayload();
      lastFormattedBrief = body;

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;

      if (statusBanner && statusText) {
        statusText.textContent = `Opening WhatsApp with +91 9262907745 with your formatted project brief.`;
        statusBanner.classList.remove('hidden');
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      if (!lastFormattedBrief) return;
      try {
        await navigator.clipboard.writeText(lastFormattedBrief);
        const prev = copyBriefBtn.textContent;
        copyBriefBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBriefBtn.textContent = prev;
        }, 2000);
      } catch (_err) {
        copyBriefBtn.textContent = 'Copy failed';
      }
    });
  }
}

function initScrollEffects() {
  const backToTopBtn = document.getElementById('back-to-top');
  const revealItems = document.querySelectorAll('.reveal-item');

  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  if (backToTopBtn) {
    window.addEventListener(
      'scroll',
      () => {
        const show = window.scrollY > 450;
        backToTopBtn.classList.toggle('opacity-0', !show);
        backToTopBtn.classList.toggle('pointer-events-none', !show);
      },
      { passive: true }
    );

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}