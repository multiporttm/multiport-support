/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// consent.js (loaded from multiportllc.com) hardcodes its "Powered by
// Multiport" icon as https://multiportllc.com/icon.svg. That response sets
// Cross-Origin-Resource-Policy: same-origin, so browsers refuse to render it
// cross-origin here. Rewrite any such <img> to a same-origin copy instead.

(function () {
  var REMOTE_ICON = 'https://multiportllc.com/icon.svg';
  var LOCAL_ICON = '/icon.svg';

  function fix(root) {
    if (!root.querySelectorAll) return;
    root.querySelectorAll('img[src="' + REMOTE_ICON + '"]').forEach(function (img) {
      img.src = LOCAL_ICON;
    });
  }

  fix(document);

  new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        if (node.tagName === 'IMG' && node.src === REMOTE_ICON) {
          node.src = LOCAL_ICON;
        } else {
          fix(node);
        }
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
