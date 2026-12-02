/* =========================================================
   Inevitable, Inc. · site mechanics
   - Starfield
   - Hype translator (hover / tap tooltips + global Translate switch)
   - Reveal-on-scroll and current-day highlighting
   No libraries. Everything degrades to plain readable text without JS.
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Starfield ---------- */
  // Seeded random so the sky looks the same on every visit.
  var seed = 7;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  var sky = document.querySelector(".sky");
  if (sky) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 160; i++) {
      var star = document.createElement("span");
      var size = rand() < 0.85 ? 1 : 2;
      var opacity = (0.15 + rand() * 0.6).toFixed(2);
      star.className = "star" + (rand() < 0.25 ? " twinkle" : "");
      star.style.cssText =
        "left:" + (rand() * 100).toFixed(2) + "%;" +
        "top:" + (rand() * 100).toFixed(2) + "%;" +
        "width:" + size + "px;height:" + size + "px;" +
        "opacity:" + opacity + ";--o:" + opacity + ";" +
        "animation-delay:" + (rand() * 5).toFixed(2) + "s;";
      frag.appendChild(star);
    }
    sky.appendChild(frag);
  }

  /* ---------- Hype translator ---------- */
  // In the HTML, a buzzword is written as:
  //   <span class="hype" data-tr="plain-English translation">buzzword</span>
  // This turns it into: original text, translated text, and a tooltip.
  var hypes = Array.prototype.slice.call(document.querySelectorAll(".hype"));

  function capitalizeLike(source, text) {
    var first = source.charAt(0);
    if (first && first === first.toUpperCase() && first !== first.toLowerCase()) {
      return text.charAt(0).toUpperCase() + text.slice(1);
    }
    return text;
  }

  hypes.forEach(function (el, n) {
    var original = el.textContent;
    var translation = capitalizeLike(original, el.getAttribute("data-tr") || "");

    var src = document.createElement("span");
    src.className = "hype-src";
    src.textContent = original;

    var tr = document.createElement("span");
    tr.className = "hype-tr";
    tr.textContent = translation;

    var tip = document.createElement("span");
    tip.className = "hype-tip";
    tip.id = "hype-tip-" + n;
    tip.setAttribute("role", "tooltip");

    el.textContent = "";
    el.appendChild(src);
    el.appendChild(tr);
    el.appendChild(tip);

    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-describedby", tip.id);
    el._hype = { original: original, translation: translation, tip: tip };
  });

  function setTips(translated) {
    hypes.forEach(function (el) {
      var h = el._hype;
      // Normally the tooltip shows the translation.
      // With Translate on, it shows what the company originally said.
      h.tip.setAttribute("data-kicker", translated ? "They said" : "Translation");
      h.tip.textContent = translated ? h.original : h.translation;
    });
  }
  setTips(false);

  // Keep a tooltip inside the screen edges.
  function placeTip(el) {
    var tip = el._hype.tip;
    tip.style.setProperty("--shift", "0px");
    var r = tip.getBoundingClientRect();
    var pad = 12;
    var width = document.documentElement.clientWidth;
    var shift = 0;
    if (r.left < pad) shift = pad - r.left;
    else if (r.right > width - pad) shift = width - pad - r.right;
    tip.style.setProperty("--shift", Math.round(shift) + "px");
  }

  function closeAll(except) {
    hypes.forEach(function (el) {
      if (el !== except) el.classList.remove("is-open");
    });
  }

  hypes.forEach(function (el) {
    el.addEventListener("mouseenter", function () { placeTip(el); });
    el.addEventListener("focus", function () { placeTip(el); });
    // Tap (phones) or click toggles the tooltip.
    el.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !el.classList.contains("is-open");
      closeAll(el);
      el.classList.toggle("is-open", open);
      if (open) placeTip(el);
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        el.click();
      }
    });
  });
  document.addEventListener("click", function () { closeAll(null); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });

  // Global Translate switch.
  var toggle = document.querySelector(".translate-switch");
  if (toggle) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var on = toggle.getAttribute("aria-checked") !== "true";
      toggle.setAttribute("aria-checked", String(on));
      document.body.classList.toggle("translated", on);
      closeAll(null);
      setTips(on);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(reveals, function (el) { revealObserver.observe(el); });
  }

  /* ---------- Current day in the menu ---------- */
  var menuLinks = document.querySelectorAll(".day-menu a");
  var days = document.querySelectorAll(".day");
  if ("IntersectionObserver" in window && menuLinks.length) {
    var dayObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        Array.prototype.forEach.call(menuLinks, function (a) {
          var current = a.getAttribute("href") === "#" + id;
          a.classList.toggle("is-current", current);
          // On phones the menu scrolls sideways; keep the current day in view.
          var menu = a.parentNode;
          if (current && menu.scrollWidth > menu.clientWidth) {
            menu.scrollLeft = a.offsetLeft - menu.clientWidth / 2 + a.offsetWidth / 2;
          }
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Array.prototype.forEach.call(days, function (d) { dayObserver.observe(d); });
  }
})();
