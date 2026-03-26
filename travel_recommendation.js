let travelData = {};

fetch("travel_recommendation_api.json")
  .then(res => res.json())
  .then(data => {
    travelData = data;
  });

function search() {
  const input = document.getElementById("searchInput").value.trim().toLowerCase();
  const resultsContainer = document.getElementById("results");

  resultsContainer.innerHTML = ""; 

  let results = [];

  if (input.includes("beach")) {
    results = travelData.beaches;
  }

  else if (input.includes("temple")) {
    results = travelData.temples;
  }

  else {
    travelData.countries.forEach(country => {
      if (country.name.toLowerCase().includes(input)) {
        results = country.cities;
      }
    });
  }

  if (results.length === 0) {
    resultsContainer.innerHTML = "<p>No results found</p>";
    return;
  }

  results.forEach(item => {
  const card = document.createElement("div");
  card.classList.add("cards");

  card.innerHTML = `
    <img src="${item.imageUrl}" alt="${item.name}">
    <div class="card-content">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
    </div>
  `;

  resultsContainer.appendChild(card);
  });
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("results").innerHTML = "";
}