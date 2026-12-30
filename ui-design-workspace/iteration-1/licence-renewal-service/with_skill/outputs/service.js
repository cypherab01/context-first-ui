/* Carries the answer between the three draft pages and checks it when the person
   presses Continue. The real service does both on the server.
   Old JavaScript on purpose, so that old phones can run it. */
(function () {
  'use strict';

  var KEY = 'licence-renewal';

  function byId(id) { return document.getElementById(id); }
  function read() {
    try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function save(answers) {
    try { sessionStorage.setItem(KEY, JSON.stringify(answers)); } catch (e) { /* storage is off */ }
  }
  function trim(text) { return text.replace(/^\s+|\s+$/g, ''); }

  /* Start page: offer the way back in */
  if (byId('resume')) {
    var started = read();
    if (started) {
      byId('resume').hidden = false;
      if (started.done) { byId('resume-link').href = 'check-answers.html'; }
    }
  }

  /* Question page */
  var form = byId('address-form');
  if (form) {
    var yes = byId('moved-yes'), no = byId('moved-no'), address = byId('address');
    var title = document.title;
    var before = read();

    form.noValidate = true;
    if (before) {
      yes.checked = before.moved === 'yes';
      no.checked = before.moved === 'no';
      address.value = before.address || '';
    }
    if (location.search === '?change') { byId('back').href = 'check-answers.html'; }

    var keep = function (done) {
      save({ moved: yes.checked ? 'yes' : no.checked ? 'no' : '', address: address.value, done: done });
    };

    var clear = function () {
      byId('problem').hidden = true;
      byId('moved-error').hidden = true;
      byId('address-error').hidden = true;
      byId('answers').className = 'with-card';
      byId('new-address').className = 'new-address';
      address.removeAttribute('aria-invalid');
      address.setAttribute('aria-describedby', 'address-hint');
      form.getElementsByTagName('fieldset')[0].setAttribute('aria-describedby', 'hint');
      document.title = title;
    };

    var show = function (message, errorId, fieldId) {
      byId(errorId).getElementsByTagName('span')[1].textContent = message;
      byId(errorId).hidden = false;
      byId('problem-link').textContent = message;
      byId('problem-link').href = '#' + fieldId;
      byId('problem').hidden = false;
      document.title = 'Error: ' + title;
      byId('problem').focus();
    };

    byId('problem-link').onclick = function () {
      byId(this.getAttribute('href').slice(1)).focus();
    };

    form.onsubmit = function () {
      clear();
      if (!yes.checked && !no.checked) {
        byId('answers').className = 'with-card has-error';
        form.getElementsByTagName('fieldset')[0].setAttribute('aria-describedby', 'hint moved-error');
        show('Select yes if your address has changed', 'moved-error', 'moved-yes');
        return false;
      }
      if (yes.checked && !trim(address.value)) {
        byId('new-address').className = 'new-address has-error';
        address.setAttribute('aria-invalid', 'true');
        address.setAttribute('aria-describedby', 'address-hint address-error');
        show('Enter your new address', 'address-error', 'address');
        return false;
      }
      keep(true);
      location.href = 'check-answers.html';
      return false;
    };
  }

  /* Check page */
  var answer = byId('address-answer');
  if (answer) {
    var given = read();
    if (!given || !given.done) {
      /* Opened directly: the sample answer on the page becomes the stored one */
      save({ moved: 'yes', address: answer.textContent, done: true });
    } else if (given.moved === 'no') {
      answer.textContent = 'No change. The same as on your card now.';
      byId('post-to').textContent = 'the address on your card';
    } else {
      answer.textContent = trim(given.address);
    }
  }
}());
