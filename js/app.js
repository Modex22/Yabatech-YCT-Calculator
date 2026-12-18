(() => {
  const GRADES = { A1: 6, B2: 5, B3: 4.5, C4: 4, C5: 3.5, C6: 3, D7: 0, E8: 0, F9: 0 };
  const LABELS = ['Subject 1: English Language', 'Subject 2: Mathematics',
    'Subject 3: Other Relevant Subject', 'Subject 4: Other Relevant Subject', 'Subject 5: Other Relevant Subject'];
  const FAILING = ['D7', 'E8', 'F9'];

  const form = document.getElementById('calc-form');
  const utme = document.getElementById('utme');
  const utmeError = document.getElementById('utme-error');
  const warning = document.getElementById('grade-warning');
  const result = document.getElementById('result');
  const subjectsEl = document.getElementById('subjects');

  LABELS.forEach((text, i) => {
    const wrap = document.createElement('div');
    const label = document.createElement('label');
    label.htmlFor = `subject-${i}`;
    label.textContent = text;
    const select = document.createElement('select');
    select.id = `subject-${i}`;
    select.innerHTML = '<option value="">Select grade</option>' +
      Object.entries(GRADES).map(([g, p]) => `<option value="${g}">${g} (${p.toFixed(1)})</option>`).join('');
    select.addEventListener('change', () => { updateWarning(); if (!result.hidden) calculate(); });
    wrap.append(label, select);
    subjectsEl.appendChild(wrap);
  });

  const selects = () => [...subjectsEl.querySelectorAll('select')];

  function updateWarning() {
    warning.hidden = !selects().some((s) => FAILING.includes(s.value));
  }

  function validUtme() {
    const raw = utme.value.trim();
    const n = Number(raw);
    const ok = raw !== '' && Number.isFinite(n) && n >= 0 && n <= 400;
    utmeError.hidden = ok;
    utme.classList.toggle('invalid', !ok);
    if (!ok) utmeError.textContent = 'Enter a UTME score between 0 and 400.';
    return ok ? n : null;
  }

  function calculate() {
    const score = validUtme();
    const missing = selects().filter((s) => !s.value);
    selects().forEach((s) => s.classList.toggle('invalid', !s.value));
    if (score === null || missing.length) {
      result.hidden = true;
      return;
    }
    const jamb = (score / 400) * 60;
    const olevel = selects().reduce((sum, s) => sum + GRADES[s.value], 0);
    const sitting = form.elements.sittings.value === '1' ? 10 : 5;
    const total = Math.round((jamb + olevel + sitting) * 100) / 100;
    document.getElementById('r-jamb').textContent = jamb.toFixed(2);
    document.getElementById('r-olevel').textContent = olevel.toFixed(1);
    document.getElementById('r-sitting').textContent = sitting.toFixed(1);
    document.getElementById('r-total').textContent = total.toFixed(2);
    result.hidden = false;
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); calculate(); });
  utme.addEventListener('input', () => { if (!result.hidden || utme.classList.contains('invalid')) calculate(); });
  form.elements.sittings.forEach?.call(form.elements.sittings, (r) =>
    r.addEventListener('change', () => { if (!result.hidden) calculate(); }));
  form.addEventListener('reset', () => {
    result.hidden = true;
    warning.hidden = true;
    utmeError.hidden = true;
    utme.classList.remove('invalid');
    selects().forEach((s) => s.classList.remove('invalid'));
  });
})();
