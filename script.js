document.addEventListener('DOMContentLoaded', () => {
  const enterButton = document.getElementById('enterButton');
  const heroSection = document.querySelector('.hero');
  const promiseSection = document.getElementById('promise');
  const door = document.querySelector('.door');

  const promiseButton = document.getElementById('promiseButton');
  const armyNameInput = document.getElementById('armyName');
  const certificateName = document.getElementById('certificateName');
  const certificateNumber = document.getElementById('certificateNumber');
  const certificateSection = document.getElementById('certificateSection');
  const downloadButton = document.getElementById('downloadBtn');
  const certificate = document.getElementById('certificate');
  const validationMessage = document.getElementById('validationMessage');

  function showValidationMessage(message) {
    if (validationMessage) {
      validationMessage.textContent = message;
    }
  }

  function hideValidationMessage() {
    if (validationMessage) {
      validationMessage.textContent = '';
    }
  }

  function createFloatingHearts() {
    const heartCount = 16;

    for (let index = 0; index < heartCount; index += 1) {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = '💜';
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${16 + Math.random() * 12}px`;
      heart.style.animationDuration = `${4 + Math.random() * 3}s`;
      document.body.appendChild(heart);

      window.setTimeout(() => {
        heart.remove();
      }, 7000);
    }
  }

  function createBackgroundSparkles() {
    const starsLayer = document.querySelector('.stars');

    if (!starsLayer) {
      return;
    }

    for (let index = 0; index < 20; index += 1) {
      const sparkle = document.createElement('span');
      sparkle.className = 'sparkle';
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.animationDelay = `${Math.random() * 2}s`;
      starsLayer.appendChild(sparkle);
    }
  }

  function generateCertificateNumber() {
    const randomDigits = String(Math.floor(100000 + Math.random() * 900000));
    return `ARMY-2026-${randomDigits}`;
  }

  async function ensureHtml2Canvas() {
    if (window.html2canvas) {
      return window.html2canvas;
    }

    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });

    return window.html2canvas;
  }

  enterButton?.addEventListener('click', () => {
    door?.classList.add('open');

    window.setTimeout(() => {
      heroSection?.classList.add('hidden');
      promiseSection?.classList.remove('hidden');
      promiseSection?.classList.add('show');
      promiseSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1200);
  });

  promiseButton?.addEventListener('click', () => {
    const name = armyNameInput?.value.trim() || '';

    if (!name) {
      showValidationMessage('Please enter your name so your promise can be written with love.');
      armyNameInput?.focus();
      return;
    }

    hideValidationMessage();
    certificateName.textContent = name;
    certificateNumber.textContent = `Certificate No. ${generateCertificateNumber()}`;

    certificateSection?.classList.remove('hidden');
    certificateSection?.classList.add('show');
    createFloatingHearts();
    certificateSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  downloadButton?.addEventListener('click', async () => {
    if (!certificate) {
      return;
    }

    try {
      const html2canvas = await ensureHtml2Canvas();
      const canvas = await html2canvas(certificate, {
        backgroundColor: '#fffdf9',
        scale: 2,
      });

      const link = document.createElement('a');
      link.download = 'army-promise-certificate.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Certificate download failed:', error);
      window.alert('The certificate could not be downloaded right now.');
    }
  });

  createBackgroundSparkles();
});
