/* Renders the card page from window.CARD. All text is inserted as text, not HTML. */
(function () {
  'use strict';

  var core = window.CardCore;
  var card = window.CARD;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function byId(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    var node = byId(id);
    if (node) node.textContent = value;
  }

  function setHidden(id, hidden) {
    var node = byId(id);
    if (node) node.hidden = hidden;
  }

  function makeIcon(name) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#icon-' + name);
    svg.appendChild(use);
    return svg;
  }

  function detailRow(options) {
    var li = document.createElement('li');
    li.className = 'detail-item detail-item--' + options.icon;
    var tag = options.href ? 'a' : 'div';
    var row = document.createElement(tag);
    row.className = 'detail-row' + (options.href ? '' : ' detail-row--static');

    if (options.href) {
      row.href = options.href;
      if (options.external) {
        row.target = '_blank';
        row.rel = 'noopener noreferrer';
      }
    }

    var iconTile = document.createElement('span');
    iconTile.className = 'detail-row__icon';
    iconTile.setAttribute('aria-hidden', 'true');
    iconTile.appendChild(makeIcon(options.icon));

    var body = document.createElement('span');
    body.className = 'detail-row__body';

    var label = document.createElement('span');
    label.className = 'detail-row__label';
    label.textContent = options.label;

    var value = document.createElement('span');
    value.className = 'detail-row__value';
    value.textContent = options.value;

    body.appendChild(label);
    body.appendChild(value);
    row.appendChild(iconTile);
    row.appendChild(body);

    if (options.href) {
      var arrow = document.createElement('span');
      arrow.className = 'detail-row__arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.appendChild(makeIcon(options.external ? 'arrow-up-right' : 'arrow-right'));
      row.appendChild(arrow);
      row.setAttribute('aria-label', options.label + ': ' + options.value);
    }

    li.appendChild(row);
    return li;
  }

  function buildRows(data) {
    var rows = [];
    var email = core.normalizeEmail(data.email);
    var phoneHref = core.telHref(data.phone);
    var website = core.safeUrl(data.website, 'https://');

    if (email) {
      rows.push({ icon: 'mail', label: 'Email', value: email, href: 'mailto:' + email });
    }
    if (core.clean(data.phone) && phoneHref) {
      rows.push({ icon: 'phone', label: 'Phone', value: core.clean(data.phone), href: 'tel:' + phoneHref });
    }
    if (website) {
      rows.push({ icon: 'globe', label: 'Website', value: core.stripProtocol(website), href: website, external: true });
    }
    if (core.clean(data.location)) {
      rows.push({ icon: 'map-pin', label: 'Location', value: core.clean(data.location), href: '' });
    }
    return rows;
  }

  /* Up to three links show their names; more become icon-only buttons. */
  function renderSocial(data) {
    var links = core.socialLinks(data);
    var list = byId('social-list');
    if (!list) return;
    list.textContent = '';
    list.hidden = !links.length;
    list.classList.toggle('social-list--labels', links.length <= 3);
    links.forEach(function (link) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'social-link';
      a.href = link.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', link.label);
      a.appendChild(makeIcon(link.key));
      var label = document.createElement('span');
      label.className = 'social-link__label';
      label.textContent = link.label;
      a.appendChild(label);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function showError() {
    var shell = byId('card');
    var panel = byId('panel');
    if (shell) shell.setAttribute('aria-busy', 'false');
    if (panel) panel.classList.add('is-error');
    setHidden('save-block', true);
    setHidden('contact-details', true);
    setHidden('error-panel', false);
  }

  function setupPhoto(data) {
    var photo = byId('avatar-photo');
    var initials = byId('avatar-initials');
    var rawPhoto = core.clean(data.photo);
    if (!photo || !initials || !rawPhoto) return;

    photo.addEventListener('load', function () {
      photo.hidden = false;
      initials.hidden = true;
    });
    photo.addEventListener('error', function () {
      photo.hidden = true;
      initials.hidden = false;
    });
    photo.src = rawPhoto;
  }

  function setupSaveButton(name) {
    var button = byId('save-contact');
    var label = byId('save-label');
    var hint = byId('save-hint');
    var use = byId('save-icon');
    if (!button) return;

    var defaultLabel = 'Save to contacts';
    var defaultHint = 'Name, phone, email and links';
    var resetTimer = null;

    button.setAttribute('aria-label', 'Save ' + name + ' to your contacts');
    button.setAttribute('type', 'text/vcard');

    function reset() {
      window.clearTimeout(resetTimer);
      button.classList.remove('is-busy');
      button.removeAttribute('aria-busy');
      if (label) label.textContent = defaultLabel;
      if (hint) hint.textContent = defaultHint;
      if (use) use.setAttribute('href', '#icon-user-plus');
    }

    button.addEventListener('click', function (event) {
      if (button.classList.contains('is-busy')) {
        event.preventDefault();
        return;
      }
      button.classList.add('is-busy');
      button.setAttribute('aria-busy', 'true');
      if (label) label.textContent = 'Opening contact\u2026';
      if (hint) hint.textContent = 'Choose \u201cAdd contact\u201d if your phone asks.';
      if (use) use.setAttribute('href', '#icon-loader');
      resetTimer = window.setTimeout(reset, 3200);
    });

    window.addEventListener('pageshow', reset);
  }

  function render() {
    if (!core || !card || typeof card !== 'object' || !core.clean(card.name)) {
      throw new Error('Card data is missing.');
    }

    var name = core.clean(card.name);
    var role = core.clean(card.role);
    var company = core.clean(card.company);
    var tagline = core.clean(card.tagline);
    var location = core.clean(card.location);

    setText('card-name', name);
    setText('card-role', role || company);
    setText('card-company', company);
    setText('card-tagline', tagline);
    setText('card-location', location);
    setText('footer-name', name);

    setHidden('card-role', !role && !company);
    setHidden('role-sep', !role || !company);
    setHidden('card-company', !company);
    setHidden('card-tagline', !tagline);
    setHidden('hero-location', !location);

    var initials = core.getInitials(card);
    setText('avatar-initials', initials);
    setText('avatar-watermark', initials);

    document.title = role ? name + ' \u2014 ' + role : name;
    var description = 'Save ' + name + '\u2019s contact details to your phone in one tap.';
    var metaDescription = document.querySelector('meta[name="description"]');
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDescription = document.querySelector('meta[property="og:description"]');
    if (metaDescription) metaDescription.setAttribute('content', description);
    if (ogTitle) ogTitle.setAttribute('content', document.title);
    if (ogDescription) ogDescription.setAttribute('content', description);

    setupPhoto(card);

    var rows = buildRows(card);
    var list = byId('detail-list');
    var mount = byId('detail-mount');
    list.textContent = '';

    if (rows.length) {
      rows.forEach(function (row) {
        list.appendChild(detailRow(row));
      });
      setText('detail-count', rows.length + (rows.length === 1 ? ' detail' : ' details'));
    } else {
      var empty = document.createElement('li');
      empty.className = 'detail-empty';
      empty.textContent = 'Contact details are on the way. Use the save button to add my name to your phone.';
      list.appendChild(empty);
      mount.appendChild(list);
      setText('detail-count', '');
    }

    renderSocial(card);
    setupSaveButton(name);

    var shell = byId('card');
    if (shell) shell.setAttribute('aria-busy', 'false');
  }

  try {
    render();
  } catch (error) {
    showError();
  }
})();
