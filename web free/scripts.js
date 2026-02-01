// ================== BIẾN TOÀN CỤC ==================
let currentDownloadUrl = "";
let currentSkinName = "";
let countdownInterval = null;

// ================== RENDER HERO ==================
function renderHeroes() {
  const heroGrid = document.getElementById("heroGrid");
  heroGrid.innerHTML = "";

  heroesData.forEach(hero => {
    const heroItem = document.createElement("div");
    heroItem.className = "hero-item";
    heroItem.onclick = () => showSkins(hero);

    heroItem.innerHTML = `
      <img loading="lazy" src="${hero.image}" alt="${hero.name}">
      <div class="skin-count">${hero.skins.length}</div>
      <div class="hero-name">${hero.name}</div>
    `;

    heroGrid.appendChild(heroItem);
  });
}

// ================== SHOW SKINS ==================
function showSkins(hero) {
  const modal = document.getElementById("skinModal");
  const modalTitle = document.getElementById("modalTitle");
  const skinGrid = document.getElementById("skinGrid");

  modalTitle.textContent = `${hero.name} – ${hero.skins.length} Skin`;
  skinGrid.innerHTML = "";

  hero.skins.forEach(skin => {
    const skinCard = document.createElement("div");
    skinCard.className = "skin-card";

    skinCard.innerHTML = `
      <img loading="lazy" src="${skin.image}" alt="${skin.name}">
      <div class="skin-card-body">
        <h3>${skin.name}</h3>
        <div class="info">
          📦 ${skin.size}<br>
          📅 ${skin.date}<br>
          🆔 ID: ${skin.id}
        </div>
        <button class="download-btn"
          onclick="initiateDownload(${skin.id}, '${skin.name.replace(/'/g,"\\'")}')">
          ⬇️ Tải xuống
        </button>
      </div>
    `;

    skinGrid.appendChild(skinCard);
  });

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// ================== CLOSE MODAL ==================
function closeModal() {
  document.getElementById("skinModal").classList.remove("active");
  document.body.style.overflow = "auto";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal();
    closeSubscribePopup();
  }
});

// ================== INIT DOWNLOAD (CLOUDFLARE AUTO) ==================
function initiateDownload(skinId, skinName) {
  currentSkinName = skinName;

  // 🔥 LINK CLOUDFLARE WORKER
  currentDownloadUrl =
    "https://skin-downloader.contact-azztv.workers.dev?name=" +
    encodeURIComponent(skinName);

  const popup = document.getElementById("subscribePopup");
  popup.classList.add("active");
  document.body.style.overflow = "hidden";

  document.getElementById("countdown").style.display = "block";
  document.getElementById("subscribeBtn").style.display = "inline-block";
  document.getElementById("downloadReadyBtn").style.display = "none";

  startCountdown();
}

// ================== COUNTDOWN ==================
function startCountdown() {
  let seconds = 5;
  const countdownEl = document.getElementById("countdown");
  const subscribeBtn = document.getElementById("subscribeBtn");
  const downloadReadyBtn = document.getElementById("downloadReadyBtn");

  countdownEl.textContent = seconds;

  clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    seconds--;
    countdownEl.textContent = seconds;

    if (seconds <= 0) {
      clearInterval(countdownInterval);
      countdownEl.style.display = "none";
      subscribeBtn.style.display = "none";
      downloadReadyBtn.style.display = "inline-block";
    }
  }, 1000);
}

// ================== DOWNLOAD READY ==================
document.getElementById("downloadReadyBtn").addEventListener("click", () => {
  if (!currentDownloadUrl) {
    alert("⚠️ Skin đang cập nhật!");
    closeSubscribePopup();
    return;
  }

  const link = document.createElement("a");
  link.href = currentDownloadUrl;
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  increaseDownloadCount();
  closeSubscribePopup();
});

// ================== CLOSE POPUP ==================
function closeSubscribePopup() {
  document.getElementById("subscribePopup").classList.remove("active");
  document.body.style.overflow = "auto";
  clearInterval(countdownInterval);
}

// ================== SEARCH ==================
document.getElementById("searchInput").addEventListener("input", e => {
  const keyword = e.target.value.toLowerCase().trim();
  const heroItems = document.querySelectorAll(".hero-item");
  const heroGrid = document.getElementById("heroGrid");
  let found = false;

  heroItems.forEach((item, i) => {
    const hero = heroesData[i];
    const matchHero =
      hero.name.toLowerCase().includes(keyword) ||
      hero.id.toString().includes(keyword);

    const matchSkin = hero.skins.some(s =>
      s.name.toLowerCase().includes(keyword)
    );

    if (!keyword || matchHero || matchSkin) {
      item.style.display = "block";
      found = true;
    } else {
      item.style.display = "none";
    }
  });

  let msg = document.getElementById("noResultMsg");
  if (!found && keyword) {
    if (!msg) {
      msg = document.createElement("div");
      msg.id = "noResultMsg";
      msg.innerHTML = `
        <h3>🔍 Không tìm thấy kết quả</h3>
        <p>Thử từ khóa khác</p>
      `;
      heroGrid.appendChild(msg);
    }
  } else if (msg) msg.remove();
});

// ================== STATS ==================
function updateStats() {
  document.getElementById("totalHeroes").textContent = heroesData.length;
  document.getElementById("totalSkins").textContent =
    heroesData.reduce((t, h) => t + h.skins.length, 0);
}

// ================== VISIT & DOWNLOAD COUNT ==================
function updateVisitCount() {
  let v = localStorage.getItem("visitCount") || 0;
  v++;
  localStorage.setItem("visitCount", v);
  document.getElementById("visitCount").textContent = v;
}

function increaseDownloadCount() {
  let d = localStorage.getItem("downloadCount") || 0;
  d++;
  localStorage.setItem("downloadCount", d);
  document.getElementById("downloadCount").textContent = d;
}

// ================== INIT ==================
document.addEventListener("DOMContentLoaded", () => {
  renderHeroes();
  updateStats();
  updateVisitCount();
  document.getElementById("downloadCount").textContent =
    localStorage.getItem("downloadCount") || 0;
});
fetch("skins/list.json")
