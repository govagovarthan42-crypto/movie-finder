const input = document.getElementById("searchInput");
const status = document.getElementById("status");
const results = document.getElementById("results");
const button = document.getElementById("searchBtn");

/* EVENT LISTENER */
button.addEventListener("click", searchMovie);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    searchMovie();
  }
});

/* LOADER */
function showLoader() {
  results.innerHTML = `<div class="loader"></div>`;
}

/* MAIN FUNCTION */
async function searchMovie() {
  const query = input.value.trim();

  results.innerHTML = "";
  status.innerText = "";

  if (!query) {
    status.innerText = "⚠️ Sila masukkan nama movie";
    return;
  }

  try {
    showLoader();

    const res = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
    const data = await res.json();

    results.innerHTML = "";

    if (!data.length) {
      status.innerText = "❌ Tiada movie dijumpai";
      results.innerHTML = `<p class="empty">No results found</p>`;
      return;
    }

    data.forEach(item => {
      const show = item.show;

      const image = show.image
        ? show.image.medium
        : "https://via.placeholder.com/300x450?text=No+Image";

      const year = show.premiered
        ? show.premiered.substring(0, 4)
        : "N/A";

      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${image}" alt="${show.name}">
        <div class="card-content">
          <h3>${show.name}</h3>
          <p>📅 ${year}</p>
          <p>⭐ ${show.rating.average || "N/A"}</p>
        </div>
      `;

      results.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    status.innerText = "❌ Error loading data";
  }
}