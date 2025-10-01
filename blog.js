document.addEventListener("DOMContentLoaded", () => {
  const blogList = document.getElementById("blog-list");

  fetch("blog.json")
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(posts => {
      if (!Array.isArray(posts)) throw new Error("Invalid JSON: expected array");

      posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "blog-post";

        div.innerHTML = `
          <h3>${escapeHtml(post.title)}</h3>
          <p><strong>${escapeHtml(post.author || "Unknown")}</strong> | ${escapeHtml(post.date || "No Date")}</p>
          <p>${escapeHtml(post.content)}</p>
          ${post.url ? `<a href="${post.url}" target="_blank" class="read-more">Read More →</a>` : ""}
        `;

        blogList.appendChild(div);
      });
    })
    .catch(err => {
      console.error("Failed to load blogs:", err);
      blogList.innerHTML = `<p style="color:red;">Unable to load blog posts. Check console for details.</p>`;
    });

  // Helper to avoid HTML injection
  function escapeHtml(str = "") {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }
});

// Dark Mode Toggle
const darkToggle = document.getElementById("dark-mode-toggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Change button icon
    darkToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  });
}

