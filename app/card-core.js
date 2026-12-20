/*
 * Shared card logic. Runs in the browser (window.CardCore) and in Node
 * (require) so the page and the generated contact.vcf use the same rules.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CardCore = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function clean(value) {
    return value === null || value === undefined ? '' : String(value).trim();
  }

  /* Allow only web, mail and phone links. Reject javascript: and data: values. */
  function safeUrl(value, fallbackScheme) {
    var raw = clean(value);
    if (!raw) return '';
    if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return '';
    return (fallbackScheme || 'https://') + raw.replace(/^\/+/, '');
  }

  function normalizeEmail(value) {
    var email = clean(value).replace(/\s+/g, '');
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
  }

  function telHref(value) {
    var digits = clean(value).replace(/[^\d+]/g, '');
    return digits.replace(/\D/g, '').length >= 3 ? digits : '';
  }

  function splitName(card) {
    var first = clean(card.firstName);
    var last = clean(card.lastName);
    if (!first && !last) {
      var parts = clean(card.name).split(/\s+/).filter(Boolean);
      first = parts.shift() || '';
      last = parts.join(' ');
    }
    return { first: first, last: last };
  }

  function getInitials(card) {
    var override = clean(card.initials);
    if (override) return Array.from(override).slice(0, 3).join('').toUpperCase();
    var name = splitName(card);
    var words = (name.first + ' ' + name.last).split(/\s+/).filter(Boolean);
    if (!words.length) return '\u2022';
    var firstChar = Array.from(words[0])[0] || '';
    if (words.length === 1) {
      return (Array.from(words[0]).slice(0, 2).join('') || firstChar).toUpperCase();
    }
    var lastChar = Array.from(words[words.length - 1])[0] || '';
    return (firstChar + lastChar).toUpperCase();
  }

  function stripProtocol(value) {
    return clean(value)
      .replace(/^https?:\/\//i, '')
      .replace(/^www\./i, '')
      .replace(/\/$/, '');
  }

  function slugify(value) {
    return clean(value)
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /* Parse a public web address. Throws a user-readable Error when invalid. */
  function parseHttpUrl(value) {
    var raw = clean(value);
    if (!raw) return '';
    if (/\s/.test(raw)) {
      throw new Error('Enter a web address with no spaces.');
    }
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = 'https://' + raw;
    var parsed;
    try {
      parsed = new URL(raw);
    } catch (error) {
      throw new Error('Enter a full web address, such as https://your-domain.com/.');
    }
    if (!/^https?:$/.test(parsed.protocol) || !parsed.hostname) {
      throw new Error('Use an http or https web address.');
    }

    /* Reject hosts the browser would silently percent-encode, like "not a url". */
    var host = parsed.hostname.toLowerCase();
    var labels = host.split('.');
    var validLabels = labels.every(function (label) {
      return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label);
    });
    var isDomain = labels.length >= 2 && validLabels && labels[labels.length - 1].length >= 2;
    var isIPv4 = labels.length === 4 && labels.every(function (label) {
      return /^\d{1,3}$/.test(label) && Number(label) <= 255;
    });
    var isLocalhost = host === 'localhost' || host === '[::1]';
    if (!isDomain && !isIPv4 && !isLocalhost) {
      throw new Error('Enter a full public address, such as https://your-domain.com/.');
    }
    return parsed.href;
  }

  /* True for loopback, private LAN and link-local IPv4 addresses. */
  function isPrivateIPv4(host) {
    var parts = host.split('.');
    if (parts.length !== 4) return false;
    var valid = parts.every(function (part) {
      return /^\d{1,3}$/.test(part) && Number(part) <= 255;
    });
    if (!valid) return false;
    var a = Number(parts[0]);
    var b = Number(parts[1]);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    );
  }

  function isLocalUrl(value) {
    try {
      var parsed = new URL(value);
      var host = parsed.hostname.toLowerCase();
      return (
        parsed.protocol === 'file:' ||
        host === 'localhost' ||
        host === '::1' ||
        host === '[::1]' ||
        host.endsWith('.local') ||
        isPrivateIPv4(host)
      );
    } catch (error) {
      return false;
    }
  }

  function escapeVCard(value) {
    return clean(value)
      .replace(/\\/g, '\\\\')
      .replace(/\r\n|\r|\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  /* Fold a content line at 75 octets without splitting a UTF-8 character. */
  function foldLine(line) {
    var encoder = new TextEncoder();
    if (encoder.encode(line).length <= 75) return line;

    var chunks = [];
    var current = '';
    var currentBytes = 0;
    var limit = 75;

    Array.from(line).forEach(function (char) {
      var charBytes = encoder.encode(char).length;
      if (currentBytes + charBytes > limit && current) {
        chunks.push(current);
        current = ' ' + char;
        currentBytes = 1 + charBytes;
        limit = 75;
      } else {
        current += char;
        currentBytes += charBytes;
      }
    });
    if (current) chunks.push(current);
    return chunks.join('\r\n');
  }

  var SOCIAL_LABELS = {
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
    facebook: 'Facebook',
    youtube: 'YouTube',
    tiktok: 'TikTok',
    x: 'X',
    github: 'GitHub'
  };

  /* Filled-in social profiles, in the order they appear in the card data. */
  function socialLinks(card) {
    var social = (card && card.social) || {};
    return Object.keys(social)
      .filter(function (key) {
        return Object.prototype.hasOwnProperty.call(SOCIAL_LABELS, key);
      })
      .map(function (key) {
        return { key: key, label: SOCIAL_LABELS[key], href: safeUrl(social[key], 'https://') };
      })
      .filter(function (link) {
        return /^https?:/i.test(link.href);
      });
  }

  function buildVCard(card) {
    card = card || {};
    var name = clean(card.name);
    var parts = splitName(card);
    var role = clean(card.role);
    var company = clean(card.company);
    var phone = clean(card.phone).replace(/[\r\n]+/g, ' ');
    var email = normalizeEmail(card.email);
    var website = safeUrl(card.website, 'https://');
    var tagline = clean(card.tagline);
    var location = clean(card.location);

    var lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:' + escapeVCard(parts.last) + ';' + escapeVCard(parts.first) + ';;;',
      'FN:' + escapeVCard(name)
    ];

    if (company) lines.push('ORG:' + escapeVCard(company));
    if (role) lines.push('TITLE:' + escapeVCard(role));
    if (phone) lines.push('TEL;TYPE=CELL,VOICE:' + escapeVCard(phone));
    if (email) lines.push('EMAIL;TYPE=INTERNET,WORK:' + escapeVCard(email));
    if (website) lines.push('URL:' + escapeVCard(website));

    var notes = [];
    if (tagline) notes.push(tagline);
    if (location) notes.push('Based in ' + location);
    socialLinks(card).forEach(function (link) {
      notes.push(link.label + ': ' + link.href);
    });
    if (notes.length) lines.push('NOTE:' + escapeVCard(notes.join('\n')));

    lines.push('END:VCARD');
    return lines.map(foldLine).join('\r\n') + '\r\n';
  }

  function vcardFilename(card) {
    return (slugify((card || {}).name) || 'contact') + '.vcf';
  }

  return {
    buildVCard: buildVCard,
    clean: clean,
    getInitials: getInitials,
    isLocalUrl: isLocalUrl,
    normalizeEmail: normalizeEmail,
    parseHttpUrl: parseHttpUrl,
    safeUrl: safeUrl,
    slugify: slugify,
    socialLinks: socialLinks,
    splitName: splitName,
    stripProtocol: stripProtocol,
    telHref: telHref,
    vcardFilename: vcardFilename
  };
});
