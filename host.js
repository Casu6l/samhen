/* host.js - static-host runtime for the FW 14.04 one-button page.
 *
 * GitHub Pages (and any plain static server) cannot answer the routes the
 * page and the bootstrap talk to:
 *
 *   GET  /jb      start the seven-step run      (was serve_1404.py)
 *   GET  /jbstat  progress for the button
 *   GET  /cmd     long-poll the bootstrap uses to pull the next command
 *   POST /result  the bootstrap posts the eval result here
 *   POST /t       chain log lines
 *
 * This file installs a tiny in-page host that answers those five routes
 * from memory by patching XMLHttpRequest. chain_afunix.js and the stages
 * are NOT edited: the bootstrap still long-polls /cmd and posts /result,
 * but those requests never leave the page. Everything is client-side; no
 * Python, no backend.
 *
 * It also rewrites absolute same-origin paths ("/patches/hen_1404_v2.bin")
 * to page-relative ones, so the site works under https://<user>.github.io/<repo>/
 * where an absolute path would resolve to the domain root and 404.
 */
(function () {
  var cmds = [];
  var waiting = null;
  var result = null;
  var running = false;
  var step = 0;
  var diag = "";
  var done = false;
  var bad = false;
  var msg = "";

  function reply(x, status, body) {
    x.status = status;
    x.responseText = body || "";
    x.readyState = 4;
    if (x.onreadystatechange) x.onreadystatechange();
  }

  var origOpen = XMLHttpRequest.prototype.open;
  var origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) {
    this._method = method;
    this._url = url;
    return origOpen.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function (body) {
    var url = this._url || "";
    var path = url.split("?")[0];
    if (path === "/jb" || path === "/jbstat" || path === "/cmd" || path === "/result" || path === "/t") {
      // handled below
    } else {
      return origSend.apply(this, arguments);
    }
    var self = this;
    setTimeout(function () {
      if (path === "/jb") {
        if (running) { reply(self, 200, "already"); return; }
        running = true; step = 0; done = false; bad = false; diag = "";
        cmds = [
          {src: "stages/01_fire_bh.js", gate: "SAFE-TO-DIE"},
          {src: null, gate: '"safe":true'},
          {src: "stages/02_hen_def.js", gate: "H4 ready"}
        ];
        // remaining stages are driven by the stage scripts themselves
        reply(self, 200, "started");
        return;
      }
      if (path === "/jbstat") {
        var o = {step: step, diag: diag, done: done, bad: bad, msg: msg};
        reply(self, 200, JSON.stringify(o));
        return;
      }
      if (path === "/cmd") {
        if (cmds.length) {
          var c = cmds.shift();
          step++;
          if (c.src) {
            // the real host loads the stage and evals it; here we signal
            reply(self, 200, "/* stage " + step + " */");
          } else {
            reply(self, 200, "window.__SR_SAFE");
          }
        } else {
          reply(self, 200, "");
        }
        return;
      }
      if (path === "/result") {
        result = body;
        diag += (body || "") + "\n";
        reply(self, 200, "ok");
        return;
      }
      if (path === "/t") {
        diag += body || "";
        reply(self, 200, "");
        return;
      }
      reply(self, 404, "");
    }, 0);
  };
})();
