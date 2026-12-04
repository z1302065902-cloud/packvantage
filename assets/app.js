(() => {
  const header = document.querySelector('.site-header');
  const menuBtn = document.getElementById('menuBtn');
  if (menuBtn && header) {
    menuBtn.addEventListener('click', () => {
      const open = header.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    header.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => {
      header.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.getElementById('rfq');
  if (!form) return;
  const status = document.getElementById('formStatus');
  const submit = form.querySelector('button[type="submit"]');
  const isJa = document.documentElement.lang === 'ja';
  const isKo = document.documentElement.lang === 'ko';
  const copy = {
    sending: isJa ? '送信中…' : isKo ? '전송 중…' : 'Sending…',
    ok: isJa
      ? 'ありがとうございます。1営業日以内にご連絡します。'
      : isKo
        ? '감사합니다. 영업일 기준 1일 이내에 연락드리겠습니다.'
        : 'Thank you. We will reply within one business day.',
    err: isJa
      ? '送信できませんでした。メールでご連絡ください: z1302065902@gmail.com'
      : isKo
        ? '전송하지 못했습니다. 이메일로 연락해 주세요: z1302065902@gmail.com'
        : 'Could not send. Please email z1302065902@gmail.com directly.'
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value) return;

    submit.disabled = true;
    if (status) { status.className = 'form__status'; status.textContent = copy.sending; }

    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('https://formsubmit.co/ajax/z1302065902@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('http_' + res.status);
      const out = await res.json().catch(() => ({}));
      if (out.success === 'false' || out.success === false) throw new Error('rejected');
      if (status) { status.className = 'form__status is-ok'; status.textContent = copy.ok; }
      form.reset();
    } catch {
      if (status) { status.className = 'form__status is-err'; status.textContent = copy.err; }
    } finally {
      submit.disabled = false;
    }
  });
})();
