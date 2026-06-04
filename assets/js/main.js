/* SIRIM live mockup — interactions */
(function () {
  "use strict";

  // Mobile nav toggle
  var header = document.querySelector(".header");
  var burger = document.querySelector(".burger");
  if (burger && header) {
    burger.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Scroll reveal
  var revs = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revs.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revs.forEach(function (el) { io.observe(el); });
  } else { revs.forEach(function (el) { el.classList.add("in"); }); }

  // Count-up stats
  var nums = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && nums.length) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target,
            target = parseFloat(el.getAttribute("data-count")),
            prefix = el.getAttribute("data-prefix") || "",
            suffix = el.getAttribute("data-suffix") || "",
            t0 = null, dur = 1500;
        function fmt(n){ return n.toLocaleString("en-US"); }
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io2.unobserve(el);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { io2.observe(el); });
  }

  // Language toggle (visual only)
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".lang button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
    });
  });
})();


/* ============================================================
   Accessibility toolbar — modal: 10 toggles + 4 sliders
   ============================================================ */
(function () {
  "use strict";
  var KEY = "sirim_a11y_v2";

  var TOGGLES = [
    {key:"invert",      label:"Invert colors",      icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>'},
    {key:"mono",        label:"Monochrome",         icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5 5l14 14"/></svg>'},
    {key:"dark",        label:"Dark contrast",      icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.4 5.4 0 0 1-7.54-7.54a9 9 0 0 0-1.36-.1"/></svg>'},
    {key:"light",       label:"Light contrast",     icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v1M12 20v1M3 12h1M20 12h1M5.6 5.6l.7.7M17.7 17.7l.7.7M5.6 18.4l.7-.7M17.7 6.3l.7-.7"/></svg>'},
    {key:"lowsat",      label:"Low saturation",     icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/></svg>'},
    {key:"highsat",     label:"High saturation",    icon:'<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9"/></svg>'},
    {key:"hlinks",      label:"Highlight links",    icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 15l6-6"/><path d="M11 6l.5-.5a5 5 0 0 1 7 7l-.5.5"/><path d="M13 18l-.4.5a5 5 0 0 1-7.1 0a5 5 0 0 1 0-7l.5-.5"/></svg>'},
    {key:"hheadings",   label:"Highlight headings", icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9v6M11 9v6M7 12h4"/><path d="M15 9h2v6M14 15h4"/></svg>'},
    {key:"screenreader",label:"Screen reader",      icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2l3.5-4.5a.8.8 0 0 1 1.5.5v14a.8.8 0 0 1-1.5.5l-3.5-4.5"/></svg>'},
    {key:"readmode",    label:"Read mode",          icon:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>'}
  ];

  var SLIDERS = [
    {key:"contentScale",  label:"Content scaling",  min:75, max:150, step:5, def:100},
    {key:"fontSize",      label:"Font size",        min:75, max:150, step:5, def:100},
    {key:"lineHeight",    label:"Line height",      min:75, max:200, step:5, def:100},
    {key:"letterSpacing", label:"Letter spacing",   min:75, max:200, step:5, def:100}
  ];

  var EXCLUSIVE = {
    invert:["mono"], mono:["invert"],
    dark:["light"], light:["dark"],
    lowsat:["highsat"], highsat:["lowsat"]
  };

  function defaults() {
    var s = {};
    TOGGLES.forEach(function(t){ s[t.key] = false; });
    SLIDERS.forEach(function(sl){ s[sl.key] = sl.def; });
    return s;
  }
  function read() { try { var d=defaults(); var s=JSON.parse(localStorage.getItem(KEY)||"{}"); Object.keys(s).forEach(function(k){d[k]=s[k]}); return d; } catch(e){ return defaults(); } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} }

  var state = read();

  function applyAll() {
    var html = document.documentElement;
    var parts = [];
    if (state.invert) parts.push("invert(1) hue-rotate(180deg)");
    if (state.mono) parts.push("grayscale(1)");
    if (state.lowsat) parts.push("saturate(0.5)");
    if (state.highsat) parts.push("saturate(1.8)");
    html.style.filter = parts.join(" ");
    ["invert","mono","dark","light","hlinks","hheadings","readmode","screenreader"].forEach(function(k){
      html.classList.toggle("a11y-" + k, !!state[k]);
    });
    document.body.style.zoom = state.contentScale / 100;
    html.style.fontSize = (16 * state.fontSize / 100) + "px";
    html.style.setProperty("--a11y-line-mult", state.lineHeight / 100);
    html.style.setProperty("--a11y-letter", ((state.letterSpacing - 100) / 50) + "px");
    html.classList.toggle("a11y-line", state.lineHeight !== 100);
    html.classList.toggle("a11y-letter", state.letterSpacing !== 100);
  }
  applyAll();

  // Build modal
  var modal = document.createElement("div");
  modal.className = "a11y-modal";
  modal.setAttribute("aria-hidden", "true");

  var togglesHtml = TOGGLES.map(function(t){
    return '<button class="a11y-tog" data-key="'+t.key+'">'+t.icon+'<span>'+t.label+'</span></button>';
  }).join("");

  var slidersHtml = SLIDERS.map(function(sl){
    return '<div class="a11y-slider" data-key="'+sl.key+'">' +
      '<div class="a11y-slider-label">'+sl.label+'</div>' +
      '<input type="range" min="'+sl.min+'" max="'+sl.max+'" step="'+sl.step+'" value="'+state[sl.key]+'" aria-label="'+sl.label+'">' +
      '<span class="val">'+state[sl.key]+'%</span>' +
      '<button class="dec" aria-label="Decrease '+sl.label+'">−</button>' +
      '<button class="inc" aria-label="Increase '+sl.label+'">+</button>' +
    '</div>';
  }).join("");

  modal.innerHTML =
    '<div class="a11y-backdrop"></div>' +
    '<div class="a11y-card" role="dialog" aria-modal="true" aria-label="Accessibility tools">' +
      '<header class="a11y-card-head">' +
        '<h2>Accessibility Tools</h2>' +
        '<div class="a11y-card-actions">' +
          '<button class="a11y-iconbtn a11y-reset" aria-label="Reset all settings" title="Reset"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M19.95 11a8 8 0 1 0 -.5 4"/><path d="M20 4v5h-5"/></svg></button>' +
          '<button class="a11y-close" aria-label="Close"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12M6 6l12 12"/></svg></button>' +
        '</div>' +
      '</header>' +
      '<div class="a11y-grid">'+togglesHtml+'</div>' +
      '<div class="a11y-sliders">'+slidersHtml+'</div>' +
    '</div>';

  document.body.appendChild(modal);

  function setSliderPct(slider, sl) {
    var input = slider.querySelector("input");
    var val = parseInt(input.value);
    var pct = ((val - sl.min) / (sl.max - sl.min)) * 100;
    input.style.setProperty("--pct", pct + "%");
    slider.querySelector(".val").textContent = val + "%";
  }

  function updateUI() {
    modal.querySelectorAll(".a11y-tog").forEach(function(b){
      b.classList.toggle("on", !!state[b.getAttribute("data-key")]);
    });
    modal.querySelectorAll(".a11y-slider").forEach(function(s){
      var key = s.getAttribute("data-key");
      var sl = SLIDERS.filter(function(x){return x.key===key;})[0];
      var input = s.querySelector("input");
      input.value = state[key];
      setSliderPct(s, sl);
    });
  }
  updateUI();

  function open() { modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
  function close() { modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
  document.querySelectorAll(".a11y-trigger").forEach(function(t){ t.addEventListener("click", open); });
  modal.querySelector(".a11y-close").addEventListener("click", close);
  modal.querySelector(".a11y-backdrop").addEventListener("click", close);
  document.addEventListener("keydown", function(e){ if (e.key==="Escape" && modal.classList.contains("open")) close(); });

  modal.querySelectorAll(".a11y-tog").forEach(function(b){
    b.addEventListener("click", function(){
      var k = b.getAttribute("data-key");
      state[k] = !state[k];
      if (state[k] && EXCLUSIVE[k]) EXCLUSIVE[k].forEach(function(x){ state[x] = false; });
      applyAll(); save(state); updateUI();
    });
  });

  modal.querySelectorAll(".a11y-slider").forEach(function(slider){
    var key = slider.getAttribute("data-key");
    var sl = SLIDERS.filter(function(s){return s.key===key;})[0];
    var input = slider.querySelector("input");
    input.addEventListener("input", function(){ state[key] = parseInt(input.value); setSliderPct(slider, sl); applyAll(); save(state); });
    slider.querySelector(".dec").addEventListener("click", function(){ var v=Math.max(sl.min, state[key]-sl.step); state[key]=v; input.value=v; setSliderPct(slider,sl); applyAll(); save(state); });
    slider.querySelector(".inc").addEventListener("click", function(){ var v=Math.min(sl.max, state[key]+sl.step); state[key]=v; input.value=v; setSliderPct(slider,sl); applyAll(); save(state); });
  });

  modal.querySelector(".a11y-reset").addEventListener("click", function(){
    state = defaults();
    applyAll(); save(state); updateUI();
  });

  // Screen reader — click any element to hear its text
  document.body.addEventListener("click", function(e){
    if (!state.screenreader || !window.speechSynthesis) return;
    if (modal.contains(e.target)) return;
    var el = e.target, text = "";
    while (el && el !== document.body) {
      text = (el.textContent || "").trim().replace(/\s+/g," ");
      if (text && text.length >= 2 && text.length < 600) break;
      el = el.parentElement;
    }
    if (text && text.length >= 2 && text.length < 600) {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(u);
    }
  });
})();
