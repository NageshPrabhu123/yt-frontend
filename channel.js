const channelId = new URLSearchParams(location.search).get("id");

function openVideo(id) {
  location.href = `watch.html?id=${id}`;
}

function createVideoCard(v) {
  const thumb = v.videoThumbnails && v.videoThumbnails.length
    ? v.videoThumbnails[v.videoThumbnails.length - 1].url
    : "";
  const title = v.title || "Untitled";
  return `
    <div class="video" onclick="openVideo('${v.videoId}')">
      <div class="thumb-wrap">
        <img src="${thumb}" alt="${title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22180%22><rect width=%22320%22 height=%22180%22 fill=%22%23222%22/><text x=%22160%22 y=%2295%22 fill=%22%23555%22 text-anchor=%22middle%22 font-size=%2214%22>No Thumbnail</text></svg>'">
      </div>
      <div class="video-info">
        <p class="video-title">${title}</p>
      </div>
    </div>`;
}

async function loadChannel() {
  if (!channelId) {
    document.getElementById("videos").innerHTML = '<p class="empty-msg">No channel specified.</p>';
    return;
  }
  const videos = document.getElementById("videos");
  videos.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading channel...</p></div>';

  try {
    const r = await fetch(`${BASE}/api/v1/channels/${channelId}`);
    if (!r.ok) throw new Error();
    const d = await r.json();
    document.getElementById("channelName").textContent = d.author || "Channel";
    document.title = d.author || "Channel";

    const latest = d.latestVideos || d.videos || [];
    if (latest.length === 0) {
      videos.innerHTML = '<p class="empty-msg">No videos found for this channel.</p>';
      return;
    }
    videos.innerHTML = latest.map(v => createVideoCard(v)).join("");
  } catch {
    document.getElementById("videos").innerHTML = '<p class="empty-msg">Failed to load channel. Please try again.</p>';
  }
}

onBaseReady(() => loadChannel());
