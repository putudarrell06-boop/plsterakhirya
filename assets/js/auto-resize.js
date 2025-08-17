
// Auto resize iframe di Google Sites atau embed lainnya
(function() {
  function resize() {
    var height = document.documentElement.scrollHeight;
    window.parent.postMessage({ frameHeight: height }, "*");
  }
  window.addEventListener("load", resize);
  window.addEventListener("resize", resize);
})();
