/* helpers.js — أدوات مشتركة، كتحمّل قبل كل الملفات الأخرى.
   ----------------------------------------------------------------------------
   esc(s)     : تهريب HTML كامل (& < > " ') — نفس السلوك في كل مكان.
   ltrNum(s)  : كيغلّف الأرقام والنسب فـ <span dir="ltr"> لكي ما تقلبش فالنص العربي.
   ICO(name)  : أيقونات SVG الخاص بـ الواجهة (eye / eyeoff / globe / check / cross).
   الملفات الأخرى كتعاود غير كتسمّي هذا الدوال (alias) لكي يبقى مصدر واحد. */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ltrNum(s) {
    return '<span dir="ltr" style="display:inline-block;white-space:nowrap">' + s + '</span>';
  }

  var ICONS = {
    eyeoff: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.6 9 7 0 .9-.6 2-1.7 3.2"/><path d="M6.7 6.7C4.6 8.1 3 10.1 3 12c0 2.4 4 7 9 7 1.6 0 3-.4 4.3-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
    eye: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    globe: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    cross: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>'
  };
  function ICO(n) { return ICONS[n] || ''; }

  window.H = { esc: esc, ltrNum: ltrNum, ICO: ICO };
  window.esc = esc;
  window.ltrNum = ltrNum;
  window.ICO = ICO;
})();
