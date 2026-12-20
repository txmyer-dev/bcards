/* Builds the QR code from the public card URL and exports PNG, SVG or print. */
(function () {
  'use strict';

  var core = window.CardCore;
  var card = window.CARD || {};
  var qrFactory = window.qrcode;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var input = document.getElementById('card-url');
  var form = document.getElementById('url-form');
  var errorNode = document.getElementById('url-error');
  var statusNode = document.getElementById('qr-status');
  var frame = document.getElementById('qr-frame');
  var toastNode = document.getElementById('status-toast');

  var currentQr = null;
  var currentUrl = '';
  var toastTimer = null;

  function clean(value) {
    return String(value === null || value === undefined ? '' : value).trim();
  }

  function nameSlug() {
    return core.slugify(card.name) || 'card';
  }

  function cardName() {
    return core.clean(card.name) || 'my';
  }

  function toast(message) {
    if (!toastNode) return;
    window.clearTimeout(toastTimer);
    toastNode.textContent = message;
    toastNode.classList.add('is-visible');
    toastTimer = window.setTimeout(function () {
      toastNode.classList.remove('is-visible');
    }, 2800);
  }

  function showError(message) {
    if (errorNode) {
      errorNode.textContent = message;
      errorNode.hidden = false;
    }
    if (input) input.setAttribute('aria-invalid', 'true');
    if (statusNode) statusNode.hidden = true;
  }

  function clearError() {
    if (errorNode) {
      errorNode.textContent = '';
      errorNode.hidden = true;
    }
    if (input) input.removeAttribute('aria-invalid');
  }

  function showStatus(kind, message) {
    if (!statusNode) return;
    statusNode.className = 'qr-status qr-status--' + kind;
    statusNode.textContent = '';
    var icon = document.createElementNS(SVG_NS, 'svg');
    icon.setAttribute('class', 'icon');
    icon.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', kind === 'ok' ? '#icon-check-circle' : '#icon-alert-circle');
    icon.appendChild(use);
    var text = document.createElement('span');
    text.textContent = message;
    statusNode.appendChild(icon);
    statusNode.appendChild(text);
    statusNode.hidden = false;
  }

  function liveUrl() {
    if (!/^https?:$/.test(window.location.protocol)) return '';
    var base = new URL('./', window.location.href);
    return base.origin + base.pathname;
  }

  function displayUrl(url) {
    try {
      var parsed = new URL(url);
      var path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
      return parsed.host + path;
    } catch (error) {
      return url;
    }
  }

  function renderEmptyFrame() {
    frame.textContent = '';
    var note = document.createElement('p');
    note.className = 'qr-frame__empty';
    note.textContent = 'Add a card link to build the QR code.';
    frame.appendChild(note);
  }

  function applyUrl(rawValue, options) {
    options = options || {};
    var raw = clean(rawValue);
    if (!raw) raw = liveUrl();
    if (!raw) {
      currentQr = null;
      currentUrl = '';
      renderEmptyFrame();
      setDisplayUrl('');
      if (!options.silent) showError('Enter the public address of the card page.');
      return false;
    }

    var parsed;
    try {
      parsed = core.parseHttpUrl(raw);
    } catch (error) {
      currentQr = null;
      currentUrl = '';
      renderEmptyFrame();
      setDisplayUrl('');
      if (!options.silent) showError(error.message);
      return false;
    }

    clearError();

    try {
      var qr = qrFactory(0, 'M');
      qr.addData(parsed, 'Byte');
      qr.make();
      currentQr = qr;
      currentUrl = parsed;
    } catch (error) {
      currentQr = null;
      currentUrl = '';
      renderEmptyFrame();
      setDisplayUrl('');
      showError('This link is too long for a QR code. Use a shorter address.');
      return false;
    }

    if (input) input.value = parsed;
    frame.innerHTML = currentQr.createSvgTag({
      cellSize: 10,
      margin: 40,
      scalable: true,
      title: 'Scan to open ' + cardName() + '\u2019s digital card'
    });
    setDisplayUrl(parsed);

    if (core.isLocalUrl(parsed)) {
      showStatus(
        'warning',
        'This is a local address. Phones cannot open it until the site is published. Paste the public link to print a working code.'
      );
    } else {
      showStatus('ok', 'QR is ready. Scan it with a phone camera before you print.');
    }
    return true;
  }

  function setDisplayUrl(url) {
    var node = document.getElementById('qr-url-display');
    if (node) node.textContent = url ? displayUrl(url) : '';
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  function needQr() {
    if (currentQr && currentUrl) return true;
    toast('Add a valid card link first.');
    if (input) input.focus();
    return false;
  }

  function makePngBlob() {
    return new Promise(function (resolve, reject) {
      var count = currentQr.getModuleCount();
      var quiet = 4;
      var totalModules = count + quiet * 2;
      var cell = Math.max(1, Math.floor(1600 / totalModules));
      var size = cell * totalModules;
      var canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas is not available.'));
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#000000';
      for (var row = 0; row < count; row += 1) {
        for (var col = 0; col < count; col += 1) {
          if (currentQr.isDark(row, col)) {
            ctx.fillRect((col + quiet) * cell, (row + quiet) * cell, cell, cell);
          }
        }
      }
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error('The PNG could not be created.'));
      }, 'image/png');
    });
  }

  function downloadPng() {
    if (!needQr()) return;
    makePngBlob()
      .then(function (blob) {
        downloadBlob(blob, nameSlug() + '-qr.png');
        toast('PNG downloaded. Use this one for most print jobs.');
      })
      .catch(function () {
        toast('Could not create the PNG. Try the SVG download.');
      });
  }

  function downloadSvg() {
    if (!needQr()) return;
    var svg = currentQr.createSvgTag({
      cellSize: 16,
      margin: 64,
      scalable: false,
      title: 'Scan to open ' + cardName() + '\u2019s digital card'
    });
    var blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + svg + '\n'], {
      type: 'image/svg+xml;charset=utf-8'
    });
    downloadBlob(blob, nameSlug() + '-qr.svg');
    toast('SVG downloaded. It scales cleanly for a designer or print shop.');
  }

  function init() {
    if (!core || !qrFactory) {
      showError('The QR generator did not load. Refresh the page.');
      return;
    }

    var displayName = core.clean(card.name);
    var role = core.clean(card.role);
    var company = core.clean(card.company);
    var nameNode = document.getElementById('qr-name');
    var roleNode = document.getElementById('qr-role');
    if (nameNode) nameNode.textContent = displayName;
    if (roleNode) roleNode.textContent = [role, company].filter(Boolean).join(' \u00b7 ');

    var siteUrl = core.clean(card.siteUrl);
    var initial = siteUrl || liveUrl();
    if (input) input.value = initial;

    if (initial) {
      applyUrl(initial, { silent: true });
    } else {
      renderEmptyFrame();
      setDisplayUrl('');
      showError('Enter the public address of the card page to build the QR code.');
    }

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (applyUrl(input ? input.value : '')) {
          toast('QR updated. Download it or print the poster.');
        }
      });
    }

    if (input) {
      input.addEventListener('input', function () {
        clearError();
      });
    }

    var pngButton = document.getElementById('download-png');
    var svgButton = document.getElementById('download-svg');
    var printButton = document.getElementById('print-qr');
    if (pngButton) pngButton.addEventListener('click', downloadPng);
    if (svgButton) svgButton.addEventListener('click', downloadSvg);
    if (printButton) {
      printButton.addEventListener('click', function () {
        if (!needQr()) return;
        window.print();
      });
    }
  }

  init();
})();
