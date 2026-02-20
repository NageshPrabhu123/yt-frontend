const id = new URLSearchParams(location.search).get("id");

if (!id) {
  document.body.innerHTML = '<p style="color:#fff;text-align:center;padding:40px">No video specified.</p>';
} else {
  const player = document.getElementById("player");
  player.src = `https://www.yout-ube.com/embed/${id}?autoplay=1`;

  async function saveHistory() {
    try {
      const r = await fetch(`${BASE}/api/v1/videos/${id}`);
      if (!r.ok) throw new Error();
      const v = await r.json();
      let h = JSON.parse(localStorage.getItem("history")) || [];
      h = h.filter(x => x.id !== id);
      h.unshift({
        id,
        title: v.title || "Untitled",
        thumb: v.videoThumbnails && v.videoThumbnails.length
          ? v.videoThumbnails[v.videoThumbnails.length - 1].url
          : "",
        channel: v.author || "",
        time: Date.now()
      });
      if (h.length > 100) h.pop();
      localStorage.setItem("history", JSON.stringify(h));

      // Show video title on page
      const titleEl = document.getElementById("video-title");
      const channelEl = document.getElementById("video-channel");
      if (titleEl) titleEl.textContent = v.title || "";
      if (channelEl) channelEl.textContent = v.author || "";
    } catch {}
  }

  onBaseReady(() => saveHistory());
}
