/* =========================
   CONNECT – BOOKING PAGE LOGIC (FIXED)
   ========================= */

const bookingGrid = document.getElementById("bookingGrid");
const template = document.getElementById("bookingCardTemplate");

/* -------- LOAD BOOKINGS -------- */

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

renderBookings();

/* -------- RENDER FUNCTION -------- */

function renderBookings() {
  bookingGrid.innerHTML = "";

  if (bookings.length === 0) return;

  bookings.forEach((item, index) => {
    const card = template.content.cloneNode(true);

    const img = card.querySelector("img");
    const name = card.querySelector(".mentor-name");
    const field = card.querySelector(".mentor-field");
    const dateInput = card.querySelector(".booking-date");
    const timeInput = card.querySelector(".booking-time");
    const confirmBtn = card.querySelector(".confirm-booking");
    const removeBtn = card.querySelector("button[style]");

    img.src = ""; // user will fill
    name.innerText = item.name;
    field.innerText = item.field || "Selected Mentor";

    // restore confirmed state
    if (item.confirmed) {
      confirmBtn.innerText = "✔ Session Confirmed";
      confirmBtn.disabled = true;
      dateInput.disabled = true;
      timeInput.disabled = true;
    }

    confirmBtn.addEventListener("click", () => {
      if (!dateInput.value || !timeInput.value) {
        alert("Please select date and time");
        return;
      }

      bookings[index].date = dateInput.value;
      bookings[index].time = timeInput.value;
      bookings[index].confirmed = true;

      localStorage.setItem("bookings", JSON.stringify(bookings));
      renderBookings();
    });

    removeBtn.addEventListener("click", () => {
      bookings.splice(index, 1);
      localStorage.setItem("bookings", JSON.stringify(bookings));
      renderBookings();
    });

    bookingGrid.appendChild(card);
  });
}
