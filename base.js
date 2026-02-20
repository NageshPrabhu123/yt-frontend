// 🚀 Replace this URL with your Railway deployment URL after deploying
// Example: "https://yt-proxy-production.up.railway.app"
const BASE = "https://yt-proxy-1.onrender.com";

function onBaseReady(cb) {
  cb();
}

function showError(msg) {
  const existing = document.getElementById("error-banner");
  if (existing) return;
  const banner = document.createElement("div");
  banner.id = "error-banner";
  banner.textContent = msg;
  banner.style.cssText = "position:fixed;top:0;left:0;right:0;background:#c00;color:#fff;text-align:center;padding:10px;z-index:9999;font-size:14px;cursor:pointer;";
  banner.onclick = () => banner.remove();
  document.body.prepend(banner);
}
