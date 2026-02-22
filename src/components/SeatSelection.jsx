import React, { useState } from "react";

function SeatSelection({ bus, onBack, onConfirm }) {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const totalSeats = 24;
  const bookedSeats = [3, 7, 12, 18];

  const seats = Array.from({ length: totalSeats }, (_, i) => i + 1);

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const totalPrice = selectedSeats.length * bus.price;

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Seat Selection - {bus.name}</h2>

      {/* Seat Grid */}
      <div className="seat-grid">
        {seats.map((seat) => {
          const isBooked = bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);

          return (
            <div
              key={seat}
              onClick={() => toggleSeat(seat)}
              className={`seat 
                ${isBooked ? "booked" : ""}
                ${isSelected ? "selected" : ""}
                ${!isBooked && !isSelected ? "available" : ""}
              `}
            >
              {seat}
            </div>
          );
        })}
      </div>

      {/* Summary Section */}
      <div style={{ marginTop: "25px" }}>
        <h3>
          Selected Seats:{" "}
          {selectedSeats.length > 0
            ? selectedSeats.join(", ")
            : "None"}
        </h3>

        <h3>Total Price: ₹{totalPrice}</h3>

        {/* Buttons */}
        <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
          
          <button
            onClick={onBack}
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#6c757d",
              color: "white",
              cursor: "pointer"
            }}
          >
            Back
          </button>

          <button
            onClick={() =>
              onConfirm({
                bus,
                seats: selectedSeats,
                total: totalPrice
              })
            }
            disabled={selectedSeats.length === 0}
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: selectedSeats.length === 0
                ? "#ccc"
                : "#28a745",
              color: "white",
              cursor: selectedSeats.length === 0
                ? "not-allowed"
                : "pointer"
            }}
          >
            Confirm Booking
          </button>

        </div>
      </div>
    </div>
  );
}

export default SeatSelection;
