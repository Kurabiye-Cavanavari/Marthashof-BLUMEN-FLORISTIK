/* ===========================================================
   Blumen Floristik Marthashof — main.js
   - Bilingual toggle (DE / EN) via data-de / data-en
   - Sticky nav effect
   - Scroll reveal
   - Footer year
   =========================================================== */

(function () {
    'use strict';

    /* ---------- Year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Nav scroll state ---------- */
    var nav = document.querySelector('.nav');
    var onScroll = function () {
        if (!nav) return;
        if (window.scrollY > 24) nav.classList.add('is-scrolled');
        else nav.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Language toggle ---------- */
    var STORAGE_KEY = 'marthashof_lang';
    var langBtn = document.getElementById('langToggle');
    var activeEl = langBtn ? langBtn.querySelector('.lang-toggle__active') : null;
    var inactiveEl = langBtn ? langBtn.querySelector('.lang-toggle__inactive') : null;

    function applyLang(lang) {
        document.documentElement.setAttribute('lang', lang);
        var els = document.querySelectorAll('[data-de], [data-en]');
        els.forEach(function (el) {
            var val = el.getAttribute('data-' + lang);
            if (val !== null && val !== undefined) {
                el.innerHTML = val;
            }
        });
        if (activeEl && inactiveEl) {
            activeEl.textContent = lang.toUpperCase();
            inactiveEl.textContent = (lang === 'de' ? 'EN' : 'DE');
        }
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    var initialLang = 'de';
    try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'de' || saved === 'en') initialLang = saved;
    } catch (e) {}
    applyLang(initialLang);

    if (langBtn) {
        langBtn.addEventListener('click', function () {
            var current = document.documentElement.getAttribute('lang') || 'de';
            applyLang(current === 'de' ? 'en' : 'de');
        });
    }

    /* ---------- Reveal on scroll ---------- */
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        reveals.forEach(function (el, i) {
            // gentle stagger inside the same row
            el.style.transitionDelay = (Math.min(i, 6) * 60) + 'ms';
            io.observe(el);
        });
    } else {
        reveals.forEach(function (el) { el.classList.add('is-in'); });
    }

    /* ---------- Smooth-scroll handling for nav links (closing on small screens) ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var id = a.getAttribute('href');
            if (id.length > 1) {
                var target = document.querySelector(id);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
})();
