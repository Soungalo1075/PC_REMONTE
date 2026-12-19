// =========================================================================
// CONFIGURATION DES TELECHARGEMENTS — HORIZON S (PC Remote v1.0)
// Remplacez simplement les deux liens ci-dessous par vos liens GitHub Releases
// (ou chemins directs) une fois les fichiers mis en ligne.
// =========================================================================
const DOWNLOAD_CONFIG = {
  windowsUrl: "", // ex : "https://github.com/VOTRE_COMPTE/pc-remote/releases/download/v1.0/PC_Remote_Setup_v1.0.exe"
  androidUrl: "", // ex : "https://github.com/VOTRE_COMPTE/pc-remote/releases/download/v1.0/PC_Remote_v1.0.apk"
};

(function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");

  const saved = localStorage.getItem("pc_remote_theme");
  const initial = saved === "light" ? "light" : "dark";
  root.setAttribute("data-theme", initial);
  icon.textContent = initial === "light" ? "☾" : "☀";

  toggleBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("pc_remote_theme", next);
    icon.textContent = next === "light" ? "☾" : "☀";
  });
})();

(function initDownloads() {
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  document.querySelectorAll("[data-download]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = link.getAttribute("data-download");
      const url = target === "windows" ? DOWNLOAD_CONFIG.windowsUrl : DOWNLOAD_CONFIG.androidUrl;

      if (!url) {
        e.preventDefault();
        const fileName = target === "windows" ? "PC_Remote_Setup_v1.0.exe" : "PC_Remote_v1.0.apk";
        showToast(`Ajoutez le lien de ${fileName} dans website/app.js (voir HEBERGER_GRATUITEMENT.txt).`);
        return;
      }

      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    });
  });
})();

(function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
})();
