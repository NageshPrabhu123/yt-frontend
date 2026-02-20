function openVideo(id) {
  location.href = `watch.html?id=${id}`;
}

function formatTime(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  return d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function loadHistory() {
  const h = JSON.parse(localStorage.getItem("history")) || [];
  const videos = document.getElementById("videos");
  if (!h.length) {
    videos.innerHTML = '<p class="empty-msg">No watch history yet.</p>';
    return;
  }
  videos.innerHTML = h.map(v => `
    <div class="video" onclick="openVideo('${v.id}')">
      <div class="thumb-wrap">
        <img src="${v.thumb || ''}" alt="${v.title || ''}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22180%22><rect width=%22320%22 height=%22180%22 fill=%22%23222%22/></svg>'">
      </div>
      <div class="video-info">
        <p class="video-title">${v.title || 'Untitled'}</p>
        <span class="video-meta">${v.channel || ''}${v.time ? ' • ' + formatTime(v.time) : ''}</span>
      </div>
    </div>`).join("");
}

function clearHistory() {
  if (confirm("Clear all watch history?")) {
    localStorage.removeItem("history");
    loadHistory();
  }
}

loadHistory();
