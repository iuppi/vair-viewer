/*! Vair — cookie consent + GA4 wiring.
 *  SURFACE / MECHANISM (marketing-built per marketing CLAUDE.md Rule 5).
 *  The legal TEXT this references is COMPLIANCE-OWNED and DRAFT-pending-ratification:
 *    marketing/projects/vair-website-2026/cookie-consent-and-privacy-DRAFT.md
 *  Posture: Google Consent Mode "basic" — NOTHING loads before consent. GA4 loads ONLY on "Accepteren".
 *
 *  STATUS (2026-06-25): GA4 ID G-0QTE2EQ3J3 set; Google Ads Data Processing Terms accepted by firm-owner; GA4 retention
 *  pinned (14 months); Switzer self-hosted (no pre-consent third-party call); withdrawal now revokes consent + deletes
 *  the _ga cookies in-session (AVG art.7(3)). Specialist AVG ratification (gate 1) = "conformant with required changes".
 *  STILL OWED before live: firm-owner sign-off (gate 2) + external-counsel review of the legal text (gate 3) +
 *  an independent Dutch-native pass on the banner/privacy copy.
 */
(function () {
  'use strict';

  var GA4_ID = 'G-0QTE2EQ3J3';   // real GA4 Measurement ID (firm-owner, 2026-06-25)
  var COOKIE = 'vair_consent';
  var MAXAGE_DAYS = 180;          // re-ask after ~6 months

  /* ---- consent storage (first-party, functional) ---- */
  function read() {
    try {
      var m = document.cookie.match(/(?:^|;\s*)vair_consent=([^;]+)/);
      if (!m) return null;
      var v = JSON.parse(decodeURIComponent(m[1]));
      return (v && typeof v.analytics === 'boolean') ? v : null;
    } catch (e) { return null; }
  }
  function save(analytics) {
    var v = encodeURIComponent(JSON.stringify({ analytics: !!analytics, ts: Date.now() }));
    var exp = new Date(Date.now() + MAXAGE_DAYS * 864e5).toUTCString();
    document.cookie = COOKIE + '=' + v + '; path=/; expires=' + exp + '; SameSite=Lax';
  }

  /* ---- GA4 — loads ONLY after analytics consent ---- */
  function loadGA() {
    if (window.__vairGA) return;
    window.__vairGA = true;
    if (!GA4_ID || GA4_ID.indexOf('X') !== -1) {
      console.info('[consent] analytics consent granted — GA4 would load here once the real Measurement ID is set.');
      return;
    }
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA4_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(s);
  }

  /* ---- delete Google's _ga cookies on withdrawal (AVG art.7(3): withdrawal as effective as giving) ---- */
  function deleteGACookies() {
    var host = location.hostname;
    var parts = host.split('.');
    var registrable = parts.length > 2 ? parts.slice(-2).join('.') : host;   // www.vair.nl -> vair.nl (GA sets _ga on the registrable domain)
    var domains = ['', '; domain=' + host, '; domain=.' + host];
    if (registrable !== host) domains.push('; domain=' + registrable, '; domain=.' + registrable);
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        domains.forEach(function (d) {
          document.cookie = name + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT' + d;
        });
      }
    });
  }
  function grant() {
    if (window.__vairGA) { if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: 'granted' }); }
    else loadGA();   // first grant loads gtag (default denied -> granted inside loadGA)
  }
  function revoke() {
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: 'denied' });
    deleteGACookies();
  }
  function apply(analytics) {
    save(analytics);
    if (analytics) grant(); else revoke();
    close();
  }

  /* ---- styles (brand tokens from vair.css :root, with safe fallbacks) ---- */
  function injectStyles() {
    if (document.getElementById('cookie-styles')) return;
    var css =
      '.cookie-banner{position:fixed;left:0;right:0;bottom:0;z-index:9999;display:none;padding:20px;background:rgba(15,29,51,.30);}' +
      '.cookie-banner.open{display:block;}' +
      '.cookie-inner{max-width:680px;margin:0 auto;background:var(--paper,#FCFAF5);border:1px solid var(--navy,#1A2D4A);border-radius:6px;padding:24px 26px;box-shadow:0 12px 40px rgba(15,29,51,.22);font-family:"Switzer",system-ui,sans-serif;}' +
      '.cookie-inner h2{font-family:"Switzer",system-ui,sans-serif;font-size:18px;font-weight:700;color:var(--navy,#1A2D4A);margin:0 0 10px;}' +
      '.cookie-inner p{font-size:14px;line-height:1.55;color:var(--slate,#2D3338);margin:0 0 10px;}' +
      '.cookie-inner p.cookie-sub{font-size:13px;opacity:.85;}' +
      '.cookie-inner a{color:var(--navy,#1A2D4A);}' +
      '.cookie-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;align-items:center;}' +
      '.cookie-btn{font-family:"Switzer",system-ui,sans-serif;font-size:14px;font-weight:600;padding:11px 20px;border-radius:4px;border:1px solid var(--navy,#1A2D4A);background:var(--navy,#1A2D4A);color:var(--paper,#FCFAF5);cursor:pointer;}' +
      '.cookie-btn:hover{opacity:.92;}' +
      '.cookie-btn-text{background:none;border:none;color:var(--navy,#1A2D4A);text-decoration:underline;padding:11px 6px;font-weight:500;}' +
      '.cookie-cats{list-style:none;margin:14px 0 0;padding:0;}' +
      '.cookie-cats li{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--rule,rgba(26,45,74,.14));font-size:13px;color:var(--slate,#2D3338);}' +
      '.cookie-fixed{opacity:.7;white-space:nowrap;font-weight:600;}' +
      '.cookie-toggle{position:relative;display:inline-block;width:42px;height:24px;flex:none;}' +
      '.cookie-toggle input{opacity:0;width:0;height:0;}' +
      '.cookie-slider{position:absolute;inset:0;background:#c9c2b4;border-radius:24px;transition:.2s;cursor:pointer;}' +
      '.cookie-slider:before{content:"";position:absolute;height:18px;width:18px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s;}' +
      '.cookie-toggle input:checked + .cookie-slider{background:var(--navy,#1A2D4A);}' +
      '.cookie-toggle input:checked + .cookie-slider:before{transform:translateX(18px);}' +
      '.cookie-reopen{background:none;border:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;padding:0;opacity:.85;}' +
      '@media(max-width:520px){.cookie-actions{flex-direction:column;align-items:stretch;}.cookie-btn{width:100%;}}';
    var st = document.createElement('style');
    st.id = 'cookie-styles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ---- banner DOM ---- */
  var el;
  function build() {
    injectStyles();
    el = document.createElement('div');
    el.className = 'cookie-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Cookietoestemming');
    el.innerHTML =
      '<div class="cookie-inner">' +
        '<div class="cookie-layer" data-layer="1">' +
          '<h2>Cookies op deze site</h2>' +
          '<p>Wij gebruiken &eacute;&eacute;n soort niet-noodzakelijke cookie: analytics via Google Analytics. Daarmee zien we op hoofdlijnen hoe de site gebruikt wordt, zodat we hem kunnen verbeteren. Die cookies plaatsen we pas als je daarvoor kiest &mdash; nu staat er nog niets aan.</p>' +
          '<p class="cookie-sub">De site werkt zonder deze cookies prima. Je keuze pas je later altijd aan via &ldquo;Cookie-instellingen&rdquo; onderaan elke pagina. Meer hierover in onze <a href="/privacyverklaring">privacyverklaring</a>.</p>' +
          '<div class="cookie-actions">' +
            '<button type="button" class="cookie-btn" data-act="reject">Weigeren</button>' +
            '<button type="button" class="cookie-btn" data-act="accept">Accepteren</button>' +
            '<button type="button" class="cookie-btn cookie-btn-text" data-act="settings">Instellingen</button>' +
          '</div>' +
        '</div>' +
        '<div class="cookie-layer" data-layer="2" hidden>' +
          '<h2>Cookie-instellingen</h2>' +
          '<p>Je bepaalt zelf welke cookies we mogen plaatsen. Noodzakelijke cookies kun je niet uitzetten &mdash; zonder die werkt de site niet. Analytics zet je hieronder zelf aan of uit.</p>' +
          '<ul class="cookie-cats">' +
            '<li><span><strong>Noodzakelijk</strong><br>Onthoudt alleen je cookiekeuze. Geen tracking.</span><span class="cookie-fixed">Altijd aan</span></li>' +
            '<li><span><strong>Analytics</strong><br>Google Analytics (GA4). Statistisch inzicht in sitegebruik op hoofdlijnen.</span><label class="cookie-toggle"><input type="checkbox" id="cookie-analytics"><span class="cookie-slider"></span></label></li>' +
          '</ul>' +
          '<div class="cookie-actions">' +
            '<button type="button" class="cookie-btn" data-act="reject">Alles weigeren</button>' +
            '<button type="button" class="cookie-btn" data-act="save">Mijn keuze opslaan</button>' +
            '<button type="button" class="cookie-btn" data-act="accept">Alles accepteren</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'accept') apply(true);
      else if (act === 'reject') apply(false);
      else if (act === 'settings') showLayer(2);
      else if (act === 'save') apply(!!(document.getElementById('cookie-analytics') || {}).checked);
    });
  }
  function showLayer(n) {
    if (!el) build();
    var layers = el.querySelectorAll('.cookie-layer');
    for (var i = 0; i < layers.length; i++) layers[i].hidden = (+layers[i].getAttribute('data-layer') !== n);
    el.classList.add('open');
  }
  function open() { showLayer(1); }
  function close() { if (el) el.classList.remove('open'); }

  /* ---- footer "Cookie-instellingen" link (injected so no per-page edit needed) ---- */
  function addFooterLink() {
    var legals = document.querySelectorAll('footer .legal');
    for (var i = 0; i < legals.length; i++) {
      if (legals[i].querySelector('.cookie-reopen')) continue;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cookie-reopen';
      btn.textContent = 'Cookie-instellingen';
      btn.addEventListener('click', open);
      legals[i].appendChild(btn);
    }
  }

  /* ---- lead-event tracking: fires generate_lead on contact actions, ONLY when analytics consent is active ---- */
  function trackLeads() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
      if (!a || typeof window.gtag !== 'function') return;   // no consent / GA not loaded → no event sent
      var method = a.getAttribute('href').slice(0, 4) === 'tel:' ? 'phone' : 'email';
      window.gtag('event', 'generate_lead', { method: method });
    }, true);
  }

  function init() {
    addFooterLink();
    trackLeads();
    var c = read();
    if (c) { if (c.analytics) loadGA(); return; }   // choice remembered → no banner
    open();                                          // first visit → show banner
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.VairConsent = { open: open };
})();
