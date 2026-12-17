/* Guided image preview, following the ScanReady documentation interaction. */
(function () {
  'use strict';
  function init() {
    if (document.documentElement.lang !== 'it') return;
    if (document.querySelector('.ol-imgdialog')) return;
    var doc = document.createElement('dialog');
    var image = document.createElement('img');
    var close = document.createElement('button');
    if (typeof doc.showModal !== 'function') return;
    doc.className = 'ol-imgdialog';
    doc.setAttribute('aria-label', 'Anteprima immagine');
    image.className = 'ol-imgdialog__image';
    close.className = 'ol-imgdialog__close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Chiudi anteprima');
    close.textContent = '×';
    doc.append(close, image);
    document.body.appendChild(doc);
    var previous = null, scale = 1, x = 0, y = 0, startX = 0, startY = 0;
    var startDistance = 0, startScale = 1, pointers = new Map(), dragging = false;

    function zoom(value) {
      scale = Math.max(1, Math.min(5, value));
      if (scale === 1) x = y = 0;
      var maxX = image.clientWidth * (scale - 1) / 2;
      var maxY = image.clientHeight * (scale - 1) / 2;
      x = Math.max(-maxX, Math.min(maxX, x));
      y = Math.max(-maxY, Math.min(maxY, y));
      image.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + scale + ')';
    }
    function distance() {
      var pts = Array.from(pointers.values());
      return pts.length < 2 ? 0 : Math.hypot(pts[0].clientX - pts[1].clientX, pts[0].clientY - pts[1].clientY);
    }
    document.addEventListener('click', function (e) {
      var link = e.target.closest && e.target.closest('a');
      if (!link || !link.closest('.ol-doc-pair, .ol-it-zoom') || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      var thumbnail = link.querySelector('img');
      if (!thumbnail) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      previous = link;
      pointers.clear();
      startDistance = 0;
      dragging = false;
      image.src = link.href;
      image.alt = thumbnail.alt;
      zoom(1);
      doc.showModal();
      document.documentElement.classList.add('ol-imgdialog-open');
      close.focus();
    }, true);
    close.addEventListener('click', function () { doc.close(); });
    doc.addEventListener('click', function (e) { if (e.target === doc) doc.close(); });
    doc.addEventListener('close', function () {
      document.documentElement.classList.remove('ol-imgdialog-open');
      image.removeAttribute('src');
      if (previous) previous.focus();
    });
    image.addEventListener('wheel', function (e) {
      e.preventDefault();
      zoom(scale + (e.deltaY < 0 ? 0.25 : -0.25));
    }, { passive: false });
    image.addEventListener('dblclick', function (e) {
      e.preventDefault(); zoom(scale === 1 ? 2.5 : 1);
    });
    image.addEventListener('pointerdown', function (e) {
      pointers.set(e.pointerId, e);
      image.setPointerCapture(e.pointerId);
      if (pointers.size === 1) {
        dragging = true; startX = e.clientX - x; startY = e.clientY - y;
      } else if (pointers.size === 2) {
        startDistance = distance(); startScale = scale; dragging = false;
      }
    });
    image.addEventListener('pointermove', function (e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, e);
      if (pointers.size === 2 && startDistance) zoom(startScale * distance() / startDistance);
      else if (pointers.size === 1 && dragging && scale > 1) {
        x = e.clientX - startX; y = e.clientY - startY; zoom(scale);
      }
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (name) {
      image.addEventListener(name, function (e) {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) startDistance = 0;
        if (!pointers.size) dragging = false;
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
