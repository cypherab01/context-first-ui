/* Stands in for the server in this static draft. Old syntax on purpose, for old phones.
   Answers stay in this browser tab only and go when the tab is closed (shared computers).
   They are never put in the web address. */
(function () {
  'use strict';

  var KEY = 'renewal-address';
  var DRAFT = 'renewal-address-draft';

  function $(id) { return document.getElementById(id); }
  function read(key) {
    try { return JSON.parse(window.sessionStorage.getItem(key)); } catch (e) { return null; }
  }
  function write(key, value) {
    try { window.sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage is off: go on without it */ }
  }
  function drop(key) {
    try { window.sessionStorage.removeItem(key); } catch (e) { /* as above */ }
  }

  function questionPage(form) {
    var title = document.title;
    var fromCheck = /[?&]from=check/.test(window.location.search);
    var saved = read(DRAFT) || read(KEY);

    if (fromCheck) { $('back').href = 'check-answers.html#address'; }
    if (saved) {
      $('no').checked = saved.changed === 'no';
      $('yes').checked = saved.changed === 'yes';
      $('new-address').value = saved.address || '';
    }

    function answer() {
      return {
        changed: $('yes').checked ? 'yes' : $('no').checked ? 'no' : '',
        address: $('new-address').value
      };
    }
    function keepDraft() { write(DRAFT, answer()); }
    form.addEventListener('input', keepDraft);
    form.addEventListener('change', keepDraft);

    function clearErrors() {
      document.title = title;
      $('summary').hidden = true;
      $('choice-error').textContent = '';
      $('new-address-error').textContent = '';
      $('choices').className = 'choices';
      $('new-address-field').className = 'reveal field';
      $('new-address').removeAttribute('aria-invalid');
    }
    function showError(message, field) {
      document.title = 'Error: ' + title;
      $('summary-link').textContent = message;
      $('summary-link').href = '#' + field;
      $('summary').hidden = false;
      if (field === 'new-address') {
        $('new-address-error').textContent = message;
        $('new-address-field').className = 'reveal field wrong';
        $('new-address').setAttribute('aria-invalid', 'true');
      } else {
        $('choice-error').textContent = message;
        $('choices').className = 'choices wrong';
      }
      $('summary').focus();
    }
    $('summary-link').addEventListener('click', function (e) {
      e.preventDefault();
      $(this.getAttribute('href').slice(1)).focus();
    });

    form.addEventListener('submit', function (e) {
      var a = answer();
      e.preventDefault();
      clearErrors();
      if (!a.changed) { showError('Select no if this is still your address, or yes if it has changed', 'no'); return; }
      if (a.changed === 'yes' && !a.address.trim()) { showError('Enter your new address', 'new-address'); return; }
      write(KEY, a);
      drop(DRAFT);
      window.location.href = 'check-answers.html?changed=' + a.changed + (fromCheck ? '#address' : '');
    });
  }

  function checkPage(value) {
    var current = value.textContent;
    window.addEventListener('pageshow', function () {
      var a = read(KEY);
      if (a && a.changed === 'yes') {
        value.textContent = a.address.trim().replace(/\n\s*\n+/g, '\n');
        $('address-note').textContent = 'New address. We will post your new licence here. Before, it was ' + current.split('\n').join(', ') + '.';
      } else if (!a && /[?&]changed=yes/.test(window.location.search)) {
        value.textContent = 'We did not get your new address';
        $('address-note').textContent = 'Choose Change and type it again.';
      }
    });
  }

  if ($('address-form')) { questionPage($('address-form')); }
  if ($('address-value')) { checkPage($('address-value')); }
}());
