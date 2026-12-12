const games = [
  {
    title: "Naruto x Boruto Connections",
    category: "Acao",
    size: "3.69 GB",
    rating: "4.8",
    driveUrl: "https://drive.google.com/drive/folders/1-gB5gKWV17j5DONsk9lvV5ODe2Xyk39A",
cover: "url('file_000000006e7c820ebf9389318eaede43.png') center / cover"
  },
  {
    title: "Turbo Circuit",
    category: "Corrida",
    size: "860 MB",
    rating: "4.7",
    driveUrl: "https://drive.google.com/",
    cover: "linear-gradient(135deg, #5d251b, #171016)"
  },
  {
    title: "Lost Kingdom",
    category: "Aventura",
    size: "2.4 GB",
    rating: "4.9",
    driveUrl: "https://drive.google.com/",
    cover: "linear-gradient(135deg, #17435b, #11141d)"
  },
  {
    title: "Street League",
    category: "Esportes",
    size: "740 MB",
    rating: "4.6",
    driveUrl: "https://drive.google.com/",
    cover: "linear-gradient(135deg, #59431c, #1a1710)"
  },
  {
    title: "Neon Arena",
    category: "Acao",
    size: "1.8 GB",
    rating: "4.8",
    driveUrl: "https://drive.google.com/",
    cover: "linear-gradient(135deg, #552f73, #17111d)"
  },
  {
    title: "Mountain Rush",
    category: "Corrida",
    size: "920 MB",
    rating: "4.5",
    driveUrl: "https://drive.google.com/",
    cover: "linear-gradient(135deg, #2e5c58, #101a19)"
  },
  {
    title: "Forest Quest",
    category: "Aventura",
    size: "1.5 GB",
    rating: "4.7",
    driveUrl: "https://drive.google.com/",
    cover: "linear-gradient(135deg, #315d30, #10180f)"
  },
  {
    title: "Final Goal",
    category: "Esportes",
    size: "980 MB",
    rating: "4.4",
    driveUrl: "https://drive.google.com/",
    cover: "linear-gradient(135deg, #1d4b63, #10151b)"
  }
];

const grid = document.querySelector("#gameGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter");
let selectedCategory = "Todos";

function downloadIcon() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14"/></svg>';
}

function renderGames() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = games.filter((game) => {
    const matchesCategory = selectedCategory === "Todos" || game.category === selectedCategory;
    const matchesSearch = game.title.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.map((game) => `
    <article class="game-card">
      <div class="game-cover">
        <span class="game-tag">${game.category}</span>
        <div class="game-cover-art" style="background:${game.cover}" role="img" aria-label="Capa de ${game.title}"></div>
      </div>
      <div class="game-info">
        <div class="game-title-row">
          <h3>${game.title}</h3>
          <span class="rating">★ ${game.rating}</span>
        </div>
        <p class="game-meta">${game.category} · ${game.size}</p>
        <a class="download-button" href="${game.driveUrl}" target="_blank" rel="noopener noreferrer">
          ${downloadIcon()} Baixar APK
        </a>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    renderGames();
  });
});

searchInput.addEventListener("input", renderGames);

document.querySelector("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

renderGames();
