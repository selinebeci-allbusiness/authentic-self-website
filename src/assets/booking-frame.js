(function () {
  var frame = document.querySelector("[data-booking-frame]");
  if (!frame) return;
  var params = new URLSearchParams(location.search);
  var target = new URL("scheduling/" + frame.getAttribute("data-booking-frame"), document.currentScript.src);
  ["token", "do", "c", "t", "o", "paid", "canceled"].forEach(function (name) {
    if (params.has(name)) target.searchParams.set(name, params.get(name));
  });
  var observer;
  frame.addEventListener("load", function () {
    if (observer) observer.disconnect();
    var main = frame.contentDocument && frame.contentDocument.querySelector("main");
    if (!main) return;
    function resize() { frame.height = Math.ceil(main.getBoundingClientRect().height); }
    resize();
    if (window.ResizeObserver) {
      observer = new ResizeObserver(resize);
      observer.observe(main);
    }
  });
  frame.src = target.href;
})();
