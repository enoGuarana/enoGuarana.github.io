/* Anonymous, cookie-free visit stats via GoatCounter (free for personal sites).
   Setup: create a site at https://www.goatcounter.com, then set GC_CODE below to your site code
   (the "xxxx" in xxxx.goatcounter.com). Until then, nothing is loaded or sent.
   Tracked: page views, referrer (use ?ref=name on shared links), country, device. No cookies, no personal data.
   Respects the browser's Do Not Track setting. */
(function () {
  var GC_CODE = "joaoenomoto";
  if (!GC_CODE || navigator.doNotTrack === "1" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;

  window.goatcounter = { no_onload: false, allow_local: false };
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + GC_CODE + ".goatcounter.com/count");
  document.head.appendChild(s);

  // click events: what visitors open (no identity, just counts)
  var EVENTS = [
    [/\.pdf(\?|$)|cv\.html/i, "cv"], [/^mailto:/i, "email"], [/linkedin\.com/i, "linkedin"],
    [/github\.com\/enoGuarana(\/|$)/i, "github-profile"], [/github\.com\//i, "github-repo"],
    [/youtu(\.be|be)/i, "video"], [/niaundf\.cloud/i, "hermes-demo"]
  ];
  function send(name) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "event/" + name, title: name, event: true });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (a) { var h = a.getAttribute("href"); for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i][0].test(h)) { send(EVENTS[i][1]); break; } }
    var t = e.target.closest && e.target.closest("[data-track]");
    if (t) send(t.getAttribute("data-track"));
  }, true);
  window.trackEvent = send;
})();
