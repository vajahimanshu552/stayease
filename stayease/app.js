const hotels = [
  {
    id: 1,
    name: "The Grand Palace",
    city: "rajkot",
    price: 3500,
    rating: 4.8,
    image: "image/rjk1.jpg",
    description: "Experience luxury and comfort in this beautiful hotel with excellent hospitality.",
    amenities: ["WiFi", "Swimming Pool", "Restaurant", "AC", "Parking"]
  },
  {
    id: 2,
    name: "Ocean View Resort",
    city: "rajkot",
    price: 4500,
    rating: 4.9,
    image: "image/rjk2.jpg",
    description: "Enjoy a peaceful beachside stay with stunning ocean views.",
    amenities: ["WiFi", "Beach View", "Pool", "Restaurant", "Spa"]
  },
  {
    id: 3,
    name: "Mountain Retreat",
    city: "diu",
    price: 2800,
    rating: 4.6,
    image: "image/diu2.jpg",
    description: "Relax in the mountains surrounded by beautiful natural scenery.",
    amenities: ["WiFi", "Mountain View", "Heating", "Restaurant"]
  },
  {
    id: 4,
    name: "Royal Orchid Hotel",
    city: "rajkot",
    price: 2200,
    rating: 4.5,
    image: "image/rjk3.jpg",
    description: "A modern hotel with comfortable rooms and convenient city access.",
    amenities: ["WiFi", "AC", "Restaurant", "Parking"]
  },
  {
    id: 5,
    name: "City Comfort Inn",
    city: "rajkot",
    price: 1800,
    rating: 4.3,
    image: "image/rjk4.jpg",
    description: "A budget-friendly hotel for a comfortable city stay.",
    amenities: ["WiFi", "AC", "Room Service"]
  },
  {
    id: 6,
    name: "Green Valley Resort",
    city: "diu",
    price: 5200,
    rating: 4.9,
    image: "image/diu1.jpg",
    description: "A beautiful luxury resort with a relaxing atmosphere.",
    amenities: ["WiFi", "Pool", "Garden", "Restaurant", "Spa"]
  },
  {
  id: 22,
    name: "4ever Family Hotel",
    city: "Bhavnagar",
    price: 2200,
    rating: 4.6,
    image: "image/4ever Family Hotel.jpg",
    description: "Relax in the mountains surrounded by beautiful natural scenery.",
    amenities: ["WiFi", "Mountain View", "Heating", "Restaurant"]
  },
  {
    id: 7,
    name: "Royal Residency",
    city: "Anand",
    price: 2500,
    rating: 4.5,
    image: "image/and1.jpg",
    description: "Comfortable family hotel with modern rooms and excellent hospitality.",
    amenities: ["WiFi", "AC", "Restaurant", "Parking"]
  },
  {
    id: 8,
    name: "Green Palace",
    city: "Anand",
    price: 3200,
    rating: 4.7,
    image: "image/and2.jpg",
    description: "Beautiful premium stay with garden views and relaxing rooms.",
    amenities: ["WiFi", "Pool", "Garden", "Restaurant", "AC"]
  },
  {
    id: 9,
    name: "Hotel Comfort Inn",
    city: "Anand",
    price: 1800,
    rating: 4.2,
    image: "image/and3.jpg",
    description: "Affordable accommodation for business and family travellers.",
    amenities: ["WiFi", "AC", "Parking"]
  },
  {
    id: 10,
    name: "Diamond Hotel",
    city: "Surat",
    price: 3500,
    rating: 4.6,
    image: "image/srt1.jpg",
    description: "Modern hotel with premium interiors and comfortable accommodation.",
    amenities: ["WiFi", "AC", "Pool", "Restaurant"]
  },
  {
    id: 11,
    name: "Grand Imperial",
    city: "Surat",
    price: 4200,
    rating: 4.8,
    image: "image/srt2.jpg",
    description: "Luxury-inspired stay with elegant rooms and quality service.",
    amenities: ["WiFi", "Spa", "Restaurant", "Pool", "Parking"]
  },
  {
    id: 12,
    name: "City Pride",
    city: "Surat",
    price: 2200,
    rating: 4.3,
    image: "image/srt3.jpg",
    description: "Budget-friendly city hotel for a convenient stay.",
    amenities: ["WiFi", "AC", "Room Service"]
  },
  {
    id: 13,
    name: "Royal Orchid",
    city: "Vadodara",
    price: 3000,
    rating: 4.5,
    image: "image/vdr1.jpg",
    description: "Stylish hotel with spacious rooms and modern facilities.",
    amenities: ["WiFi", "Restaurant", "AC", "Parking"]
  },
  {
    id: 14,
    name: "Sayaji Comfort",
    city: "Vadodara",
    price: 4500,
    rating: 4.9,
    image: "image/vdr2.jpg",
    description: "Premium-style accommodation with luxurious interiors.",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "AC"]
  },
  {
    id: 15,
    name: "Grand Heritage",
    city: "Vadodara",
    price: 2500,
    rating: 4.4,
    image: "image/vdr3.jpg",
    description: "Relaxing stay with comfortable rooms and friendly service.",
    amenities: ["WiFi", "AC", "Garden", "Parking"]
  },
  {
    id: 16,
    name: "Urban Stay",
    city: "Ahmedabad",
    price: 2800,
    rating: 4.5,
    image: "image/ahm1.jpg",
    description: "Modern city hotel suitable for business and leisure travellers.",
    amenities: ["WiFi", "AC", "Restaurant", "Parking"]
  },
  {
    id: 17,
    name: "The Grand Ahmedabad",
    city: "Ahmedabad",
    price: 5000,
    rating: 4.9,
    image: "image/ahm2.jpg",
    description: "Premium accommodation with elegant rooms and luxury facilities.",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym"]
  },
  {
    id: 18,
    name: "Comfort Suites",
    city: "Ahmedabad",
    price: 2000,
    rating: 4.3,
    image: "image/ahm3.jpg",
    description: "Affordable and comfortable hotel for families and solo travellers.",
    amenities: ["WiFi", "AC", "Room Service", "Parking"]
  },
  {
    id: 19,
    name: "Ocean View Hotel",
    city: "Bhavnagar",
    price: 3000,
    rating: 4.6,
    image: "image/bvn1.jpg",
    description: "Relaxing hotel with beautiful interiors and comfortable rooms.",
    amenities: ["WiFi", "AC", "Restaurant", "Parking"]
  },
  {
    id: 20,
    name: "Blue Pearl Resort",
    city: "Bhavnagar",
    price: 4000,
    rating: 4.8,
    image: "image/bvn2.jpg",
    description: "Premium resort-style stay with a peaceful atmosphere.",
    amenities: ["WiFi", "Pool", "Garden", "Restaurant", "Spa"]
  },
  {
    id: 21,
    name: "Sunrise Residency",
    city: "Bhavnagar",
    price: 1900,
    rating: 4.2,
    image: "image/bvn3.jpg",
    description: "Simple and affordable rooms for a pleasant city visit.",
    amenities: ["WiFi", "AC", "Parking"]
  }
];

function getHotel(id) {
  return hotels.find(hotel => hotel.id === Number(id));
}

function getBookings() {
  return JSON.parse(localStorage.getItem("stayEaseBookings") || "[]");
}

function saveBookings(bookings) {
  localStorage.setItem("stayEaseBookings", JSON.stringify(bookings));
}

function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN");
}

function createHotelCard(hotel) {
  return `
    <article class="hotel-card">
      <img src="${hotel.image}" alt="${hotel.name}"
        onerror="this.src='https://placehold.co/600x400?text=Hotel'">

      <div class="hotel-info">
        <h3>${hotel.name}</h3>
        <p class="hotel-location">📍 ${hotel.city}, India</p>
        <p class="hotel-rating">★ ${hotel.rating} / 5</p>

        <div class="hotel-bottom">
          <div class="hotel-price">
            ₹${hotel.price.toLocaleString("en-IN")}
            <small>/ night</small>
          </div>

          <a class="book-btn" href="hotel-details.html?id=${hotel.id}">
            View Details
          </a>
        </div>
      </div>
    </article>
  `;
}

// Homepage featured hotels
const featured = document.getElementById("featuredHotels");

if (featured) {
  featured.innerHTML = hotels.slice(0, 3)
    .map(createHotelCard).join("");
}

// Homepage search
const searchForm = document.getElementById("searchForm");

if (searchForm) {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("checkin").min = today;
  document.getElementById("checkout").min = today;

  document.getElementById("checkin").addEventListener("change", e => {
    document.getElementById("checkout").min = e.target.value;
  });

  searchForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const city = document.getElementById("city").value.trim();
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    if (checkout <= checkin) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    localStorage.setItem("stayEaseSearch", JSON.stringify({
      city, checkin, checkout
    }));

    window.location.href = "hotels.html";
  });
}

// Hotel details page
const detailsContainer = document.getElementById("hotelDetails");

if (detailsContainer) {
  const id = new URLSearchParams(location.search).get("id");
  const hotel = getHotel(id);

  if (!hotel) {
    detailsContainer.innerHTML =
      '<p class="empty-message">Hotel not found. <a href="hotels.html">Explore hotels</a></p>';
  } else {
    detailsContainer.innerHTML = `
      <div class="hotel-detail">
        <img src="${hotel.image}" alt="${hotel.name}">
        <div class="detail-content">
          <p class="hotel-rating">★ ${hotel.rating} / 5</p>
          <h1>${hotel.name}</h1>
          <p>📍 ${hotel.city}, India</p>
          <p>${hotel.description}</p>
          <h3>Hotel Facilities</h3>
          <div class="amenities">
            ${hotel.amenities.map(item => `<span>✓ ${item}</span>`).join("")}
          </div>
          <div class="detail-price">
            ₹${hotel.price.toLocaleString("en-IN")} / night
          </div>
          <a class="book-btn" href="booking.html?id=${hotel.id}">
            Book This Hotel
          </a>
        </div>
      </div>
    `;
  }
}

// My bookings page
const bookingContainer = document.getElementById("myBookings");

if (bookingContainer) {
  function renderBookings() {
    const bookings = getBookings();

    if (!bookings.length) {
      bookingContainer.innerHTML = `
        <div class="empty-message">
          <h2>No bookings yet!</h2>
          <p>Explore hotels and book your next stay.</p>
          <br>
          <a class="book-btn" href="hotels.html">Explore Hotels</a>
        </div>
      `;
      return;
    }

    bookingContainer.innerHTML = bookings.map(booking => `
      <div class="booking-item">
        <div>
          <h3>${booking.hotelName}</h3>
          <p>Booking ID: ${booking.bookingId}</p>
          <p>Guest: ${booking.guestName}</p>
          <p>Payment Method: ${booking.paymentMethod || "Not selected"}</p>
          <p>Payment Status: ${booking.paymentStatus || "Pending"}</p>
          <p>📍 ${booking.city}</p>
          <p>Check-in: ${formatDate(booking.checkin)}</p>
          <p>Check-out: ${formatDate(booking.checkout)}</p>
          <p>Guests: ${booking.guests}</p>
          <p><strong>Total: ₹${booking.total.toLocaleString("en-IN")}</strong></p>
          <p>Status: <strong>${booking.status}</strong></p>
        </div>

        ${booking.status === "Confirmed" ? `
          <button class="cancel-btn"
            onclick="cancelBooking('${booking.bookingId}')">
            Cancel Booking
          </button>
        ` : ""}
      </div>
    `).join("");
  }

  renderBookings();

  window.cancelBooking = function(id) {
    if (!confirm("Are you sure you want to cancel this booking?")) return;

    const bookings = getBookings().map(booking =>
      booking.bookingId === id
        ? { ...booking, status: "Cancelled" }
        : booking
    );

    saveBookings(bookings);
    renderBookings();
  };
}