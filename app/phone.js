/*
 * Keeps the card readable when a phone browser requests the desktop site.
 * In that mode the browser ignores the viewport tag and lays the page out
 * 980 px wide or more, so the normal phone media query never matches.
 * A tall, narrow touch screen that claims to be wide is treated as a phone:
 * use the phone styles and enlarge them to fill the real screen.
 */
(function () {
  'use strict';

  var PHONE_WIDTH = 412;
  var root = document.documentElement;
  var link = document.getElementById('phone-css');
  if (!link) return;
  var normalMedia = link.media;

  function update() {
    var width = root.clientWidth;
    var height = window.innerHeight * (width / window.innerWidth);
    var wide = navigator.maxTouchPoints > 0 && width > 600 && width / height < 0.7;

    if (!wide) {
      link.media = normalMedia;
      root.style.zoom = '';
      root.style.removeProperty('--vh');
      root.style.removeProperty('--vw');
      return;
    }
    var scale = width / PHONE_WIDTH;
    link.media = 'screen';
    root.style.zoom = scale;
    root.style.setProperty('--vh', height / scale / 100 + 'px');
    root.style.setProperty('--vw', PHONE_WIDTH / 100 + 'px');
  }

  update();
  window.addEventListener('resize', update);
})();
