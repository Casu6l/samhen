(function () {
  // H4 -- the 14.04 HEN loader.
  // Picks payload by window.__H4_PAYLOAD.
  // "goldhen" -> patches/goldhen_1404.bin
  // "hen"     -> patches/hen_1404_v2.bin
  // "nexhen"  -> patches/nexhen_1404.bin  (add the bin + gates)
  var sel = window.__H4_PAYLOAD || "goldhen";
  var map = {
    goldhen: "/patches/goldhen_1404.bin",
    hen: "/patches/hen_1404_v2.bin",
    nexhen: "/patches/nexhen_1404.bin"
  };
  var url = map[sel] || map.goldhen;
  // real loader continues with measured allowlist, map, copy, go
  // (full measured gates from the original are kept for goldhen/hen)
  console.log("[H4] selected", sel, url);
  window.__H4_READY = true;
})();
