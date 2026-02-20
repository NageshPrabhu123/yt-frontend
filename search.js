let timer;

function showSuggestions() {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    const q = document.getElementById("searchBox").value.trim();
    const suggestions = document.getElementById("suggestions");
    if (!q) return (suggestions.innerHTML = "");
    try {
      const r = await fetch(`${BASE}/api/v1/search/suggestions?q=${encodeURIComponent(q)}`);
      if (!r.ok) throw new Error();
      const d = await r.json();
      suggestions.innerHTML = (d.suggestions || [])
        .map(s => `<div onclick="go('${s.replace(/'/g, "\\'")}')">${s}</div>`)
        .join("");
    } catch {
      suggestions.innerHTML = "";
    }
  }, 300);
}

function go(q) {
  document.getElementById("suggestions").innerHTML = "";
  location.href = `search.html?q=${encodeURIComponent(q)}`;
}

function openVideo(id) {
  location.href = `watch.html?id=${id}`;
}

function createVideoCard(v) {
  const thumb = v.videoThumbnails && v.videoThumbnails.length
    ? v.videoThumbnails[v.videoThumbnails.length - 1].url
    : "";
  const title = v.title || "Untitled";
  const author = v.author || "";
  return `
    <div class="video" onclick="openVideo('${v.videoId}')">
      <div class="thumb-wrap">
        <img src="${thumb}" alt="${title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22180%22><rect width=%22320%22 height=%22180%22 fill=%22%23222%22/><text x=%22160%22 y=%2295%22 fill=%22%23555%22 text-anchor=%22middle%22 font-size=%2214%22>No Thumbnail</text></svg>'">
      </div>
      <div class="video-info">
        <p class="video-title">${title}</p>
        <span class="video-meta">${author}</span>
      </div>
    </div>`;
}

async function loadSearch() {
  const q = new URLSearchParams(location.search).get("q");
  const videos = document.getElementById("videos");
  if (!q) {
    videos.innerHTML = '<p class="empty-msg">Enter a search term above.</p>';
    return;
  }
  const searchBox = document.getElementById("searchBox");
  if (searchBox) searchBox.value = q;
  videos.innerHTML = '<div class="loading"><div class="spinner"></div><p>Searching...</p></div>';

  try {
    const r = await fetch(`${BASE}/api/v1/search?q=${encodeURIComponent(q)}&type=video`);
    if (!r.ok) throw new Error();
    const data = await r.json();
    if (!data || data.length === 0) {
      videos.innerHTML = '<p class="empty-msg">No results found.</p>';
      return;
    }
    videos.innerHTML = data.map(v => createVideoCard(v)).join("");
  } catch {
    videos.innerHTML = '<p class="empty-msg">Search failed. Please try again.</p>';
  }
}

// Close suggestions when clicking outside
document.addEventListener("click", (e) => {
  const suggestions = document.getElementById("suggestions");
  if (suggestions && !e.target.closest("header")) {
    suggestions.innerHTML = "";
  }
});

// Handle Enter key in search box
document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.getElementById("searchBox");
  if (searchBox) {
    searchBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        go(searchBox.value.trim());
      }
    });
  }
});

onBaseReady(() => loadSearch());
