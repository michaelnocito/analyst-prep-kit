/*
 * ga-guard_v01.js
 * Bot guard for Google Analytics 4, property G-6C09BL3WH1.
 * Version 01, written 2026-12-11.
 *
 * Why it exists
 *   From Nov 13 to Dec 10, 2026, GA counted hundreds of one-second "Direct"
 *   visits from data-center countries (Singapore, China, "(not set)") with no
 *   returning users. Those are scripts and crawlers, not readers.
 *
 * What it does
 *   1. If the visitor looks automated (navigator.webdriver is true, or the
 *      user agent is headless or names a bot, crawler or audit tool), GA is
 *      switched off for the page with the official ga-disable flag.
 *   2. Otherwise the page_view is held until a person shows up: a scroll,
 *      a click or tap, a key press, or the page staying visible for 3 seconds.
 *
 * How pages use it
 *   Each page's head keeps its normal gtag snippet, with the config line
 *   changed to: gtag('config', 'G-6C09BL3WH1', { send_page_view: false });
 *   and this file loaded right after that snippet with "defer".
 *
 * Limits
 *   GA cannot clean data it already collected. Bots that act like people
 *   (scrolling, staying 3+ seconds) can still get through; use the GA
 *   segments and data filters for those.
 */
(function () {
  'use strict';
  var ID = 'G-6C09BL3WH1';
  var DISABLE_KEY = 'ga-disable-' + ID;
  var VISIBLE_MS = 3000;

  // Already switched off (local preview or owner opt-out): do nothing.
  if (window[DISABLE_KEY] === true) return;

  var ua = navigator.userAgent || '';
  var automatedUA = /headless|bot\b|bot\/|crawl|spider|slurp|lighthouse|pagespeed|gtmetrix|phantomjs|puppeteer|playwright|selenium|python|curl|wget|httpclient|java\//i;
  var noLanguages = !navigator.languages || navigator.languages.length === 0;

  if (navigator.webdriver === true || automatedUA.test(ua) || noLanguages) {
    window[DISABLE_KEY] = true;
    return;
  }

  var sent = false;
  var timer = null;
  var signals = ['scroll', 'pointerdown', 'touchstart', 'keydown'];

  function send() {
    if (sent) return;
    sent = true;
    clearTimeout(timer);
    signals.forEach(function (name) { window.removeEventListener(name, send, true); });
    document.removeEventListener('visibilitychange', onVisibility);
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view');
    }
  }

  function startTimer() {
    clearTimeout(timer);
    timer = setTimeout(send, VISIBLE_MS);
  }

  function onVisibility() {
    if (document.visibilityState === 'visible') startTimer();
    else clearTimeout(timer);
  }

  signals.forEach(function (name) {
    window.addEventListener(name, send, { capture: true, passive: true });
  });
  document.addEventListener('visibilitychange', onVisibility);
  if (document.visibilityState === 'visible') startTimer();
})();
