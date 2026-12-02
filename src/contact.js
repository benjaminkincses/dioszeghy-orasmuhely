const shopEmail = 'dioszeghypeter@freemail.hu';

const copy = {
  hu: {
    subject: 'Árajánlatkérés',
    greeting: 'Tisztelt Diószeghy Péter!',
    name: 'Név',
    phone: 'Telefonszám',
    draft: 'Küldje el a piszkozatot a levelezőprogramjában. Ha nem nyílt meg, a Szöveg másolása gombbal kimásolhatja az üzenetet.',
    copied: 'Az üzenet a vágólapra került. Beillesztheti a levelezőprogramjába.',
    manual: 'A szöveget alább kijelöltük. Másolja ki, majd küldje el a műhely e-mail-címére.',
    required: 'Kérjük, töltse ki ezt a mezőt.'
  },
  en: {
    subject: 'Repair estimate',
    greeting: 'Dear Mr Diószeghy,',
    name: 'Name',
    phone: 'Phone',
    draft: 'Send the draft in your email app. If it did not open, use Copy message to copy your enquiry.',
    copied: 'Message copied. You can paste it into your email app.',
    manual: 'The prepared message is selected below. Copy it and send it to the workshop’s email address.',
    required: 'Please complete this field.'
  }
};

export function initContact() {
  const panel = document.getElementById('ajanlat');
  const form = document.getElementById('quoteForm');
  if (!panel || !form) return;

  const service = form.elements.service;
  const name = form.elements.name;
  const phone = form.elements.phone;
  const message = form.elements.message;
  const copyButton = document.getElementById('quoteCopy');
  const status = document.getElementById('quoteStatus');
  const manual = document.getElementById('quoteManual');
  const prepared = document.getElementById('quotePrepared');
  const strings = () => document.documentElement.lang.startsWith('en') ? copy.en : copy.hu;
  let statusKey = '';

  function setStatus(key) {
    statusKey = key;
    status.textContent = strings()[key] || '';
    manual.hidden = key !== 'manual';
  }

  function showLinkedPanel() {
    if (location.hash === '#ajanlat') panel.open = true;
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href="#ajanlat"]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    panel.open = true;
    const value = link.dataset.quoteService;
    if (value && Array.from(service.options).some(option => option.value === value)) service.value = value;
    setStatus('');
  });
  window.addEventListener('hashchange', showLinkedPanel);
  showLinkedPanel();

  function validate() {
    for (const field of [name, message]) {
      field.setCustomValidity(field.value.trim() ? '' : strings().required);
    }
    return form.reportValidity();
  }

  function draft() {
    const text = strings();
    const subject = text.subject + ': ' + service.selectedOptions[0].textContent;
    const signature = [text.name + ': ' + name.value.trim()];
    if (phone.value.trim()) signature.push(text.phone + ': ' + phone.value.trim());
    const body = [text.greeting, '', message.value.trim(), '', ...signature].join('\r\n');
    return { subject, body };
  }

  form.addEventListener('input', event => {
    if (event.target.setCustomValidity) event.target.setCustomValidity('');
    setStatus('');
  });
  document.addEventListener('dio-language', () => {
    name.setCustomValidity('');
    message.setCustomValidity('');
    if (statusKey === 'manual') {
      const { subject, body } = draft();
      prepared.value = subject + '\r\n\r\n' + body;
    }
    setStatus(statusKey);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validate()) return;
    const { subject, body } = draft();
    setStatus('draft');
    location.href = 'mailto:' + shopEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  copyButton.addEventListener('click', async () => {
    if (!validate()) return;
    const { subject, body } = draft();
    const text = subject + '\r\n\r\n' + body;
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('manual');
      prepared.value = text;
      prepared.focus();
      prepared.select();
    }
  });
  form.hidden = false;
}
