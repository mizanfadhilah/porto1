// Ubah daftar ini untuk memasukkan project milik Anda sendiri.
const projects = [
  {
    id: 1, title: "Coffe Shop — IbuSenja", category: "Website & Identity",
    description: "Kemudahan user untuk mengakses dan memesan menu dan payment: identity, about, menu, and contact",
    year: "2026", role: "Brand Strategy · Visual Design", initials: "Ibu Senja",
    color: "#dce8d2", image: "kedaikopiibusenja.png", link: "https://mizanfadhilah.github.io/kedaikopiibusenja1/"
  },
  {
    id: 2, title: "Barber Shop — Jujun", category: "Website & Identity",
    description: "Konsep pertama yang meenawarkan booking kursi, moderl, harga dan lokasi shop dengan tampilan yang modern dan memudahkan pengguna",
    year: "2026", role: "web desiigner", initials: "Jujun",
    color: "#e9dfd3", image: "BarbershopJujun.png", link: "https://mizanfadhilah.github.io/efek_barbershop_jujun/"
  },
  {
    id: 3, title: "Ceramic Store — Maju Jaya", category: "Website & Developer Store",
    description: "Website toko keramik dengan fitur katalog produk, detail produk, dan integrasi pembayaran online untuk memudahkan pelanggan dalam berbelanja.",
    year: "2026", role: "web developer · Content", initials: "CV Makmur Jaya ",
    color: "#e8dfe8", image: "Keramikstore.png", link: "https://mizanfadhilah.github.io/Tokokeramik/"
  },
  {
    id: 4, title: "Portfolio Website", category: "Idea Creative & Developer",
    description: "Website portfolio responsif dengan komponen interaktif, navigasi dinamis.",
    year: "2026", role: "Frontend Development", initials: "Koi Pond",
    color: "#dce3eca2", image: "koipond.png", link: "https://mizanfadhilah.github.io/koi-pond-portfolio/"
  },
   {
    id: 5, title: "Portfolio Website", category: "Idea Creative & Developer",
    description: "Website portfolio responsif dengan komponen interaktif, navigasi dinamis.",
    year: "2026", role: "Frontend Development", initials: "Angkringan Kang Wito",
    color: "#dce3ec", image: "AngkringanKWT.png", link: "https://mizanfadhilah.github.io/angkringan/"
  },
     {
    id: 6, title: "Game Website", category: "Idea Creative & Developer",
    description: "Craft simple chess game online that can play multiplayer with other user or ai that have various different level",
    year: "2026", role: "Games", initials: "Master chess",
    color: "#dce3ec", image: "catur.png", link: ""
  }
  
];

const infoTab = document.querySelector("#infoTab");
const projectsTab = document.querySelector("#projectsTab");
const infoPanel = document.querySelector("#infoPanel");
const projectsPanel = document.querySelector("#projectsPanel");
const projectGrid = document.querySelector("#projectGrid");
const dialog = document.querySelector("#projectDialog");

function switchTab(tab) {
  const showProjects = tab === "projects";
  infoPanel.hidden = showProjects;
  projectsPanel.hidden = !showProjects;
  infoTab.classList.toggle("active", !showProjects);
  projectsTab.classList.toggle("active", showProjects);
  infoTab.setAttribute("aria-selected", String(!showProjects));
  projectsTab.setAttribute("aria-selected", String(showProjects));
}

infoTab.addEventListener("click", () => switchTab("info"));
projectsTab.addEventListener("click", () => switchTab("projects"));

const projectCount = document.querySelector("#projectCount");
const projectPrev = document.querySelector("#projectPrev");
const projectNext = document.querySelector("#projectNext");

function updateCarouselControls() {
  const maxScroll = Math.max(0, projectGrid.scrollWidth - projectGrid.clientWidth);
  const atStart = projectGrid.scrollLeft <= 2;
  const atEnd = projectGrid.scrollLeft >= maxScroll - 2;
  projectPrev.disabled = atStart;
  projectNext.disabled = atEnd;

  const cards = [...projectGrid.querySelectorAll(".project-card")];
  let current = 0;
  if (cards.length) {
    const trackLeft = projectGrid.getBoundingClientRect().left;
    current = cards.findIndex(card => card.getBoundingClientRect().right > trackLeft + 4);
    if (current < 0) current = cards.length - 1;
  }
  projectCount.textContent = `${String(current + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
}

function renderProjects() {
  projectGrid.innerHTML = projects.map(project => `
    <button class="project-card" type="button" data-project-id="${project.id}"
      aria-label="Lihat detail ${escapeHTML(project.title)}">
      <div class="project-thumb" style="--thumb:${escapeHTML(project.color)}">
        ${project.image
          ? `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)}">`
          : `<span>${escapeHTML(project.initials || project.title.slice(0, 4))}</span>`}
      </div>
      <span class="project-category">${escapeHTML(project.category)}</span>
      <strong>${escapeHTML(project.title)}</strong>
      <p>${escapeHTML(project.description)}</p>
    </button>
  `).join("");
  requestAnimationFrame(updateCarouselControls);
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

projectGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-project-id]");
  if (!card) return;
  const project = projects.find(item => item.id === Number(card.dataset.projectId));
  if (!project) return;

  document.querySelector("#dialogCategory").textContent = project.category;
  document.querySelector("#dialogTitle").textContent = project.title;
  document.querySelector("#dialogDescription").textContent = project.description;
  document.querySelector("#dialogYear").textContent = project.year;
  document.querySelector("#dialogRole").textContent = project.role;
  const link = document.querySelector("#dialogLink");
  link.href = project.link || "#";
  link.hidden = !project.link || project.link === "#";
  dialog.showModal();
});

document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

function moveCarousel(direction) {
  const card = projectGrid.querySelector(".project-card");
  if (!card) return;
  const gap = parseFloat(getComputedStyle(projectGrid).gap) || 0;
  projectGrid.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
}

projectPrev.addEventListener("click", () => moveCarousel(-1));
projectNext.addEventListener("click", () => moveCarousel(1));
projectGrid.addEventListener("scroll", updateCarouselControls, { passive: true });
window.addEventListener("resize", updateCarouselControls);

// Render awal; tambah project sebanyak apa pun melalui array "projects" di atas.
renderProjects();
