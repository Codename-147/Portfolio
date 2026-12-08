document.addEventListener("DOMContentLoaded", () => {
  const skillsGrid = document.getElementById("skillsGrid");
  const roadmapGrid = document.getElementById("roadmapGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const toast = document.getElementById("toast");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // Render Skills Cards
  function renderSkills(filter = "all") {
    const filtered = filter === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((item) => item.category === filter);

    skillsGrid.innerHTML = filtered.map((skill) => `
      <article class="skill-card">
        <div class="skill-meta">
          <span class="skill-cat">${skill.label}</span>
          <span class="skill-badge">${skill.status}</span>
        </div>
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
        <div class="skill-usecase"><strong>Applied In:</strong> ${skill.useCase}</div>
      </article>
    `).join("");
  }

  // Render Active Learning Roadmap
  function renderRoadmap() {
    roadmapGrid.innerHTML = ROADMAP_DATA.map((track) => `
      <article class="roadmap-card">
        <div class="roadmap-header">
          <span class="roadmap-stage">${track.stage}</span>
        </div>
        <h3>${track.title}</h3>
        <p>${track.summary}</p>
        <ul class="roadmap-milestones">
          ${track.milestones.map((m) => `<li>${m}</li>`).join("")}
        </ul>
      </article>
    `).join("");
  }

  // Filter Button Handlers
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSkills(btn.dataset.filter);
    });
  });

  // Expandable Project Architecture Details
  document.querySelectorAll(".toggle-details").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.toggle("open");
    });
  });

  // One-Click Copy Chips
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  document.querySelectorAll(".copy-chip").forEach((chip) => {
    chip.addEventListener("click", async () => {
      const text = chip.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // Mobile Menu Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  renderSkills("all");
  renderRoadmap();
});
