const resourceList = document.getElementById("resource-list");
const darkToggle = document.getElementById("dark-mode-toggle");

// Dark Mode Toggle (reuse same)
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Load resources from JSON
fetch("resources.json")
  .then(res => res.json())
  .then(data => {
    data.resources.forEach(res => {
      const div = document.createElement("div");
      div.classList.add("resource-item");
      div.innerHTML = `
        <h3>${res.title}</h3>
        <p>Type: ${res.type}</p>
        <a href="${res.link}" target="_blank">Open</a>
      `;
      resourceList.appendChild(div);
    });
  })
  .catch(err => {
    resourceList.innerHTML = "<p>Unable to load resources. Check console for details.</p>";
    console.error(err);
  });
