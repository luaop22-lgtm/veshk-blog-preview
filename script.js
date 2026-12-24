const dialog = document.querySelector('#subscribe-dialog');
document.querySelector('#close-subscribe').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelectorAll('.subscribe-form, #dialog-form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  dialog.close();
  alert('Это демонстрационный макет. Данные не отправляются.');
}));
