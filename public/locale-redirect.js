(function () {
  try {
    var stored = window.localStorage.getItem("pryvo-locale");
    if (stored !== "en" && stored !== "ha" && stored !== "ar") {
      stored = "en";
    }

    var path = window.location.pathname;
    var isRoot = path === "/" || path === "/index.html";
    var isEnglishHome = path === "/en/" || path === "/en/index.html";
    var target = "/" + stored + "/";

    if (isRoot || (isEnglishHome && stored !== "en")) {
      if (path !== target) {
        window.location.replace(target);
      }
    }
  } catch {
    return;
  }
})();
