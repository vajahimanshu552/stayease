const allHotelsContainer = document.getElementById("allHotels");
const filterCity = document.getElementById("filterCity");
const priceFilter = document.getElementById("priceFilter");

const savedSearch = JSON.parse(
  localStorage.getItem("stayEaseSearch") || "null"
);

if (savedSearch) {
  filterCity.value = savedSearch.city || "";
}

function renderHotels() {
  const city = filterCity.value.trim().toLowerCase();
  const maxPrice = priceFilter.value;

  const filteredHotels = hotels.filter(hotel => {
    const cityMatch = hotel.city.toLowerCase().includes(city);

    const priceMatch =
      maxPrice === "all" || hotel.price <= Number(maxPrice);

    return cityMatch && priceMatch;
  });

  if (filteredHotels.length === 0) {
    allHotelsContainer.innerHTML = `
      <div class="empty-message">
        <h2>No hotels found!</h2>
        <p>Try another city or price range.</p>
      </div>
    `;
    return;
  }

  allHotelsContainer.innerHTML =
    filteredHotels.map(createHotelCard).join("");
}

filterCity.addEventListener("input", renderHotels);
priceFilter.addEventListener("change", renderHotels);

renderHotels();