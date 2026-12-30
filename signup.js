// Sends the sign-up form to The Crash Combo list in Brevo without leaving the page.
document.querySelectorAll('form[data-signup]').forEach(function (form) {
  var status = form.querySelector('.status'), button = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    button.disabled = true; status.textContent = 'Signing you up';
    fetch(form.action + '?isAjax=1', { method: 'POST', body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.success) { form.reset(); status.textContent = "You're on the list. See you at a show."; }
        else { status.textContent = 'That email address didn\u2019t work. Check it and try again.'; }
      })
      .catch(function () { status.textContent = 'We couldn\u2019t reach the list. Check your connection and try again.'; })
      .then(function () { button.disabled = false; });
  });
});
