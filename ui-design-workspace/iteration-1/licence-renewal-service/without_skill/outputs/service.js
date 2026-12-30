/* Checks the address question and carries the answer to the next page.
   Written in old-style JavaScript so it runs on old phones.
   The answer stays in this browser tab and is gone when the tab is closed. */
(function () {
  'use strict';

  var KEY = 'licence-renewal-address';

  function byId(id) { return document.getElementById(id); }

  function load() {
    try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function save(answer) {
    try { sessionStorage.setItem(KEY, JSON.stringify(answer)); } catch (e) { /* storage is off */ }
  }

  /* ---------- Has your address changed? ---------- */

  function questionPage(form) {
    var no = byId('changed-no');
    var yes = byId('changed-yes');
    var fields = ['street', 'area', 'town', 'postcode'];
    var needed = {
      street: 'Enter your house number and street',
      town: 'Enter your town or city',
      postcode: 'Enter your postcode'
    };
    var pageTitle = document.title;
    var saved = load();
    var i;

    form.noValidate = true; /* use our own, clearer messages */

    if (saved) {
      (saved.changed === 'yes' ? yes : no).checked = true;
      for (i = 0; i < fields.length; i++) {
        if (saved[fields[i]]) { byId(fields[i]).value = saved[fields[i]]; }
      }
    }

    if (location.search.indexOf('change=1') > -1) {
      byId('back').href = 'check-your-answers.html';
      if (location.hash === '#street' && yes.checked) { byId('street').focus(); }
    }

    function setError(id, input, message) {
      var text = byId(id + '-error');
      text.innerHTML = '';
      text.hidden = !message;
      if (message) {
        text.innerHTML = '<span class="hidden-text">Error: </span>';
        text.appendChild(document.createTextNode(message));
        input.setAttribute('aria-describedby', id + '-error');
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-describedby');
        input.removeAttribute('aria-invalid');
      }
    }

    function mark(element, bad) {
      element.className = element.className.replace(/ ?has-error/g, '') + (bad ? ' has-error' : '');
    }

    function value(id) { return byId(id).value.replace(/^\s+|\s+$/g, ''); }

    form.onsubmit = function () {
      var errors = [];
      var unanswered = !no.checked && !yes.checked;
      var id, bad, list, item, link, answer;

      setError('changed', no, unanswered ? 'Choose no or yes' : '');
      mark(no.parentNode, unanswered);
      mark(yes.parentNode, unanswered);
      if (unanswered) { errors.push(['changed-no', 'Choose no or yes to say if your address has changed']); }

      for (id in needed) {
        if (needed.hasOwnProperty(id)) {
          bad = yes.checked && !value(id);
          setError(id, byId(id), bad ? needed[id] : '');
          mark(byId(id).parentNode, bad);
          if (bad) { errors.push([id, needed[id]]); }
        }
      }

      if (errors.length) {
        list = byId('error-list');
        list.innerHTML = '';
        for (i = 0; i < errors.length; i++) {
          item = document.createElement('li');
          link = document.createElement('a');
          link.href = '#' + errors[i][0];
          link.appendChild(document.createTextNode(errors[i][1]));
          link.onclick = function () {
            var target = byId(this.getAttribute('href').slice(1));
            var label = document.querySelector('label[for="' + target.id + '"]');
            target.focus();
            if (label) { label.scrollIntoView(); }
            return false;
          };
          item.appendChild(link);
          list.appendChild(item);
        }
        byId('error-summary').hidden = false;
        document.title = 'Error: ' + pageTitle;
        byId('error-summary').focus();
        window.scrollTo(0, byId('error-summary').offsetTop - 16);
        return false;
      }

      answer = { changed: yes.checked ? 'yes' : 'no' };
      if (yes.checked) {
        for (i = 0; i < fields.length; i++) { answer[fields[i]] = value(fields[i]); }
      }
      save(answer);
      /* Go on without putting the address in the web address bar. */
      location.href = 'check-your-answers.html';
      return false;
    };
  }

  /* ---------- Check your answers ---------- */

  function checkPage() {
    var saved = load();
    var box = byId('answer-address');
    var lines, i;

    if (saved && saved.changed === 'yes') {
      byId('answer-changed').innerHTML = 'Yes';
      byId('change-address').hidden = false;
      box.innerHTML = '';
      lines = [saved.street, saved.area, saved.town, saved.postcode];
      for (i = 0; i < lines.length; i++) {
        if (lines[i]) {
          if (box.firstChild) { box.appendChild(document.createElement('br')); }
          box.appendChild(document.createTextNode(lines[i]));
        }
      }
    }

    if (location.hash === '#end-of-draft') { byId('end-of-draft').focus(); }
  }

  if (byId('address-form')) { questionPage(byId('address-form')); }
  if (byId('answer-changed')) { checkPage(); }
}());
