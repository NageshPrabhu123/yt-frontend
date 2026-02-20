let page = 1;
let loading = false;
let allLoaded = false;

function openVideo(id) {
  location.href = `watch.html?id=${id}`;
}

function createVideoCard(v) {
  const thumb = v.videoThumbnails && v.videoThumbnails.length
    ? v.videoThumbnails[v.videoThumbnails.length - 1].url
    : "";
  const title = v.title || "Untitled";
  const author = v.author || "";
  const views = v.viewCountText || (v.viewCount ? formatViews(v.viewCount) : "");
  return `
    <div class="video" onclick="openVideo('${v.videoId}')">
      <div class="thumb-wrap">
        <img src="${thumb}" alt="${title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22180%22><rect width=%22320%22 height=%22180%22 fill=%22%23222%22/><text x=%22160%22 y=%2295%22 fill=%22%23555%22 text-anchor=%22middle%22 font-size=%2214%22>No Thumbnail</text></svg>'">
      </div>
      <div class="video-info">
        <p class="video-title">${title}</p>
        <span class="video-meta">${author}${views ? ' • ' + views : ''}</span>
      </div>
    </div>`;
}

function formatViews(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B views";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M views";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "K views";
  return n + " views";
}

async function loadTrending() {
  if (loading || allLoaded) return;
  loading = true;

  const loader = document.getElementById("page-loader");
  if (loader) loader.style.display = "flex";

  try {
    const r = await fetch(`${BASE}/api/v1/trending?page=${page}`);
    if (!r.ok) throw new Error("Failed");
    const data = await r.json();
    if (!data || data.length === 0) {
      allLoaded = true;
      if (loader) loader.style.display = "none";
      loading = false;
      return;
    }
    const videos = document.getElementById("videos");
    // Remove initial loading placeholder
    const placeholder = videos.querySelector(".loading");
    if (placeholder) placeholder.remove();

    data.forEach(v => {
      videos.innerHTML += createVideoCard(v);
    });
    page++;
  } catch (e) {
    showError("Failed to load videos. The video source may be down.");
  }

  if (loader) loader.style.display = "none";
  loading = false;
}

window.onscroll = () => {
  if (innerHeight + scrollY > document.body.offsetHeight - 300) {
    loadTrending();
  }
};

// Wait for BASE to be ready before loading
onBaseReady(() => loadTrending());
