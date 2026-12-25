(() => {
  const SITE_URL = new URL("./", location.href).href;
  let deferredInstallPrompt = null;
  let installed = false;

  const style = document.createElement("style");
  style.textContent = `
    #pwaInstall{display:none!important}\n    #taki-install-shade{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(2,8,20,.82);backdrop-filter:blur(7px);font-family:system-ui,sans-serif}
    #taki-install-card{width:min(100%,390px);padding:22px;border:1px solid #d8a900;border-radius:22px;background:linear-gradient(160deg,#15294b,#08111f);color:#fff;box-shadow:0 20px 70px #000b;text-align:center}
    #taki-install-card img{width:88px;height:88px;object-fit:cover;border-radius:20px;border:2px solid #f2b705}
    #taki-install-card h2{margin:12px 0 6px;font-size:23px;color:#f2b705}
    #taki-install-card p{font-size:14px;line-height:1.5;color:#e3eaf8;margin:8px 0}
    #taki-install-actions{display:grid;gap:9px;margin-top:16px}
    #taki-install-actions button{padding:13px 16px;border:0;border-radius:12px;font-weight:800;font-size:15px;cursor:pointer}
    #taki-install-now{background:#f2b705;color:#08111f}
    #taki-install-later{background:#263b5e;color:#fff}
    #taki-install-help{background:transparent;color:#f2b705;border:1px solid #f2b705!important}
    #taki-install-note{display:none;margin-top:12px;padding:12px;border-radius:12px;background:#ffffff12;font-size:13px;line-height:1.5;color:#fff;text-align:left}
    #taki-install-fab{position:fixed;z-index:99998;right:14px;bottom:18px;padding:12px 16px;border:1px solid #f2b705;border-radius:24px;background:#f2b705;color:#08111f;font-weight:900;box-shadow:0 5px 18px #0008}
  `;
  document.head.appendChild(style);

  const shade = document.createElement("div");
  shade.id = "taki-install-shade";
  shade.innerHTML = `
    <div id="taki-install-card" role="dialog" aria-modal="true" aria-labelledby="taki-install-title">
      <img src="./icons/icon-192.png" alt="Taki's Soccer app icon">
      <h2 id="taki-install-title">Install Taki's Soccer 2027</h2>
      <p>Get the game on your home screen for quick access and a full-screen experience.</p>
      <div id="taki-install-actions">
        <button id="taki-install-now">Install game</button>
        <button id="taki-install-help">How to install manually</button>
        <button id="taki-install-later">Maybe later</button>
      </div>
      <div id="taki-install-note">On Android: open this page in Chrome, tap the <b>⋮</b> menu, then choose <b>Install app</b> or <b>Add to Home screen</b>. On iPhone/iPad: open in Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>.</div>
    </div>`;
  document.body.appendChild(shade);

  const installButton = shade.querySelector("#taki-install-now");
  const laterButton = shade.querySelector("#taki-install-later");
  const helpButton = shade.querySelector("#taki-install-help");
  const note = shade.querySelector("#taki-install-note");

  const fab = document.createElement("button");
  fab.id = "taki-install-fab";
  fab.type = "button";
  fab.textContent = "Install game";
  fab.hidden = true;
  document.body.appendChild(fab);

  function showPrompt() {
    if (installed || window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
    shade.style.display = "flex";
  }
  function hidePrompt() {
    shade.style.display = "none";
  }
  function showManualHelp() {
    note.style.display = note.style.display === "block" ? "none" : "block";
  }
  async function install() {
    if (!deferredInstallPrompt) {
      showManualHelp();
      return;
    }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice && choice.outcome === "accepted") {
      installed = true;
      fab.hidden = true;
      hidePrompt();
    } else {
      installButton.textContent = "Install game";
    }
  }

  installButton.addEventListener("click", install);
  helpButton.addEventListener("click", showManualHelp);
  laterButton.addEventListener("click", hidePrompt);
  fab.addEventListener("click", showPrompt);
  shade.addEventListener("click", e => { if (e.target === shade) hidePrompt(); });

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.textContent = "Install game";
    fab.hidden = false;
    showPrompt();
  });

  window.addEventListener("appinstalled", () => {
    installed = true;
    fab.hidden = true;
    hidePrompt();
  });

  // Show an install invitation when someone arrives from a link or QR scan.
  // The native install action is used where the browser supports it.
  window.addEventListener("load", () => {
    if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
    fab.hidden = false;
    window.setTimeout(showPrompt, 900);
  });
})();
