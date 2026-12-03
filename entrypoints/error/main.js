import { browser } from 'wxt/browser';

function isYouTubeUrl(raw) {
  try {
    const u = new URL(raw);
    return (u.protocol === 'https:' || u.protocol === 'http:') &&
      (u.hostname === 'youtube.com' || u.hostname.endsWith('.youtube.com'));
  } catch { return false; }
}

document.title = browser.i18n.getMessage("errorTitle");
document.querySelectorAll('[data-i18n]').forEach(element => {
  const key = element.getAttribute('data-i18n');
  element.textContent = browser.i18n.getMessage(key);
  element.style.visibility = 'visible';
});

const params = new URLSearchParams(window.location.search);
const originalUrl = params.get("url");
const videoId = params.get("id");

document.getElementById("btn-back").addEventListener("click", () => {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "about:blank";
  }
});

document.getElementById("btn-once").addEventListener("click", async () => {
  if (videoId && originalUrl && isYouTubeUrl(originalUrl)) {
    const expireTime = Date.now() + 22000; 
    const data = await browser.storage.local.get("exceptions");
    const exceptions = data.exceptions || {};
    exceptions[videoId] = expireTime;
    await browser.storage.local.set({ exceptions });
    location.replace(originalUrl);
  }
});

document.getElementById("btn-permanent").addEventListener("click", async () => {
  if (videoId && originalUrl && isYouTubeUrl(originalUrl)) {
    const data = await browser.storage.local.get("exceptions");
    const exceptions = data.exceptions || {};
    exceptions[videoId] = 'permanent';
    await browser.storage.local.set({ exceptions });
    location.replace(originalUrl);
  }
});