(function () {
  'use strict';

  // Use the author's declared pixel width, not the source image's resolution.
  var panoramas = [];
  document.querySelectorAll('#main_content img[width], .inner_left img[width]').forEach(function (image) {
    var width = image.getAttribute('width').trim();
    if (/^\d+(?:\.\d+)?(?:px)?$/i.test(width) && parseFloat(width) > 1000) {
      image.classList.add('panorama-image');
      panoramas.push(image);
    }
  });

  function centerPanoramas() {
    panoramas.forEach(function (image) {
      image.style.removeProperty('--panorama-offset');
    });
    if (!window.matchMedia('(min-width: 1200px)').matches) return;

    // Some article layouts are offset for a sidebar. Center on the viewport
    // so a panorama cannot extend past the screen's left edge on large displays.
    var offsets = panoramas.map(function (image) {
      var bounds = image.getBoundingClientRect();
      return document.documentElement.clientWidth / 2 - (bounds.left + bounds.width / 2);
    });
    panoramas.forEach(function (image, index) {
      image.style.setProperty('--panorama-offset', offsets[index] + 'px');
    });
  }

  centerPanoramas();
  window.addEventListener('resize', centerPanoramas);
}());
