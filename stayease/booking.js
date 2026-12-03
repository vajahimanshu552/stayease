const bookingHotel = document.getElementById("bookingHotel");
const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

const hotelId = new URLSearchParams(location.search).get("id");
const selectedHotel = getHotel(hotelId);

const savedDates = JSON.parse(
  localStorage.getItem("stayEaseSearch") || "null"
);

const today = new Date().toISOString().split("T")[0];

const checkinInput = document.getElementById("bookingCheckin");
const checkoutInput = document.getElementById("bookingCheckout");

// PAYMENT OPTIONS CODE
const paymentRadios = document.querySelectorAll(
  'input[name="paymentMethod"]'
);

const upiFields = document.getElementById("upiFields");
const cardFields = document.getElementById("cardFields");

paymentRadios.forEach(radio => {
  radio.addEventListener("change", function () {
    upiFields.hidden = this.value !== "UPI";
    cardFields.hidden = this.value !== "Card";
  });
});

// DATE SETTINGS
checkinInput.min = today;
checkoutInput.min = today;

if (savedDates) {
  checkinInput.value = savedDates.checkin || "";
  checkoutInput.value = savedDates.checkout || "";
}

checkinInput.addEventListener("change", () => {
  checkoutInput.min = checkinInput.value;

  if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
    checkoutInput.value = "";
  }
});

// HOTEL DETAILS
if (!selectedHotel) {
  bookingForm.style.display = "none";

  bookingHotel.innerHTML = `
    <p class="empty-message">
      Hotel not found. <a href="hotels.html">Explore hotels</a>
    </p>
  `;
} else {
  bookingHotel.innerHTML = `
    <div class="booking-summary">
      <h3>${selectedHotel.name}</h3>
      <p>📍 ${selectedHotel.city}, India</p>
      <p>Price: ₹${selectedHotel.price.toLocaleString("en-IN")} / night</p>
    </div>
  `;

  // BOOKING FORM SUBMIT
  bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const guestName = document.getElementById("guestName").value.trim();
    const guestEmail = document.getElementById("guestEmail").value.trim();
    const guestPhone = document.getElementById("guestPhone").value.trim();
    const guestCount = Number(document.getElementById("guestCount").value);

    const checkin = checkinInput.value;
    const checkout = checkoutInput.value;

    if (!guestName || !guestEmail || !guestPhone) {
      alert("Please fill all guest details.");
      return;
    }

    if (!/^[0-9]{10}$/.test(guestPhone)) {
      alert("Enter a valid 10 digit phone number.");
      return;
    }

    if (guestCount < 1 || guestCount > 10) {
      alert("Guests must be between 1 and 10.");
      return;
    }

    if (!checkin || !checkout || checkin < today || checkout <= checkin) {
      alert("Please select valid check-in and check-out dates.");
      return;
    }

    // PAYMENT VALIDATION
    const selectedPayment = document.querySelector(
      'input[name="paymentMethod"]:checked'
    );

    if (!selectedPayment) {
      alert("Please select a payment method.");
      return;
    }

    const paymentMethod = selectedPayment.value;
    let paymentStatus = "";

    if (paymentMethod === "Cash") {
      paymentStatus = "Pay at Hotel";
    }

    if (paymentMethod === "UPI") {
      const upiId = document.getElementById("upiId").value.trim();
      const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;

      if (!upiPattern.test(upiId)) {
        alert("Please enter a valid UPI ID.");
        return;
      }

      paymentStatus = "UPI Demo Payment";
    }

    if (paymentMethod === "Card") {
      const cardName = document.getElementById("cardName").value.trim();
      const cardNumber = document.getElementById("cardNumber").value.replace(/\s/g, "");
      const cardExpiry = document.getElementById("cardExpiry").value.trim();
      const cardCVV = document.getElementById("cardCVV").value.trim();

      if (!cardName) {
        alert("Enter card holder name.");
        return;
      }

      if (!/^[0-9]{16}$/.test(cardNumber)) {
        alert("Enter a valid 16 digit card number.");
        return;
      }

      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
        alert("Enter expiry in MM/YY format.");
        return;
      }

      if (!/^[0-9]{3,4}$/.test(cardCVV)) {
        alert("Enter a valid CVV.");
        return;
      }

      paymentStatus = "Card Demo Payment";
    }

    // TOTAL AMOUNT CALCULATION
    const startDate = new Date(checkin + "T00:00:00");
    const endDate = new Date(checkout + "T00:00:00");

    const nights = Math.round(
      (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    const total = nights * selectedHotel.price;

    // SAVE BOOKING
    const booking = {
      bookingId: "SE" + Date.now(),
      hotelId: selectedHotel.id,
      hotelName: selectedHotel.name,
      city: selectedHotel.city,
      guestName,
      guestEmail,
      guestPhone,
      guests: guestCount,
      checkin,
      checkout,
      nights,
      total,
      paymentMethod,
      paymentStatus,
      status: "Confirmed",
      bookedAt: new Date().toISOString()
    };

    const bookings = getBookings();
    bookings.push(booking);
    saveBookings(bookings);

    // BOOKING CONFIRMATION
    bookingMessage.innerHTML = `
      <div class="success-message">
        <h2>🎉 Booking Confirmed!</h2>

        <p>Thank you, ${guestName}!</p>
        <p>Your Booking ID: <strong>${booking.bookingId}</strong></p>
        <p>Hotel: ${selectedHotel.name}</p>
        <p>Number of nights: ${nights}</p>

        <p>Payment Method: ${paymentMethod}</p>
        <p>Payment Status: ${paymentStatus}</p>

        <h3>Total Amount: ₹${total.toLocaleString("en-IN")}</h3>

        <br>

        <a class="book-btn" href="my-bookings.html">
          View My Bookings
        </a>
      </div>
    `;

    bookingForm.style.display = "none";
  });
}