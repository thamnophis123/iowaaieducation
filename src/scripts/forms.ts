// Sends form submissions to the Iowa AI Education forms service.
// Submissions are stored as "pending" and reviewed before anything is shown.
document.querySelectorAll<HTMLFormElement>('form[data-endpoint]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('.form-status');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const body: Record<string, unknown> = {};
    fd.forEach((v, k) => (body[k] = v));
    if (form.querySelector('input[name="contact_ok"]')) {
      body.contact_ok = fd.get('contact_ok') === 'on';
    }

    if (button) button.disabled = true;
    if (status) status.textContent = 'Sending...';
    try {
      const res = await fetch(form.dataset.endpoint as string, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.reset();
        form.querySelector<HTMLElement>('#email-field, [data-email-field]')?.setAttribute('hidden', '');
        if (status) status.textContent = form.dataset.success ?? 'Thank you!';
      } else if (status) {
        status.textContent = data.error ?? 'Something went wrong. Please try again.';
      }
    } catch {
      if (status) status.textContent = 'Could not send. Please check your connection and try again.';
    } finally {
      if (button) button.disabled = false;
    }
  });
});
