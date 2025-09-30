// Demo bus data
const buses = [
  { id: "BUS101", from: "Pune", to: "Mumbai", time: "08:00", price: 450, type: "AC", amenities: ["WiFi"] },
  { id: "BUS102", from: "Pune", to: "Nagpur", time: "06:30", price: 1200, type: "Sleeper", amenities: [] },
  { id: "BUS103", from: "Pune", to: "Mumbai", time: "14:00", price: 500, type: "Non-AC", amenities: [] }
];

// Results page
if (document.getElementById("bus-list")) {
  const list = document.getElementById("bus-list");
  buses.forEach(bus => {
    const div = document.createElement("div");
    div.className = "bus-card";
    div.innerHTML = `
      <p><strong>${bus.id}</strong> - ${bus.from} → ${bus.to}</p>
      <p>Time: ${bus.time} | ₹${bus.price} | ${bus.type}</p>
      <p>Amenities: ${bus.amenities.join(", ") || "None"}</p>
      <a href="seats.html">Select Seats</a>
    `;
    list.appendChild(div);
  });
}

// Seats page
if (document.getElementById("seat-map")) {
  const seatMap = document.getElementById("seat-map");
  let selectedSeats = [];

  for (let i = 1; i <= 24; i++) {
    const seat = document.createElement("div");
    seat.className = "seat available";
    seat.innerText = i;

    if (Math.random() < 0.2) { // Random booked seats
      seat.className = "seat booked";
    } else {
      seat.onclick = () => {
        if (seat.classList.contains("selected")) {
          seat.classList.remove("selected");
          selectedSeats = selectedSeats.filter(s => s !== i);
        } else {
          seat.classList.add("selected");
          selectedSeats.push(i);
        }
      };
    }
    seatMap.appendChild(seat);
  }

  document.getElementById("proceedPayment").onclick = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
    } else {
      window.location.href = "payment.html";
    }
  };
}

// Payment page
if (document.getElementById("paymentForm")) {
  document.getElementById("paymentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("paymentForm").classList.add("hidden");
    const ticket = document.getElementById("ticket");
    ticket.classList.remove("hidden");
    document.getElementById("ticketDetails").innerText = 
      "Your booking is confirmed. Ticket ID: TICKET-" + Date.now();
  });
}
