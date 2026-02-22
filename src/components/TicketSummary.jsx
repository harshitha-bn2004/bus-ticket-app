import React from "react";

function TicketSummary({ details, onReset }) {
  return (
    <div className="bus-card">
      <h2>🎟 Booking Confirmed!</h2>

      <p><strong>Bus:</strong> {details.bus.name}</p>
      <p><strong>Route:</strong> {details.bus.from} → {details.bus.to}</p>
      <p><strong>Seats:</strong> {details.seats.join(", ")}</p>
      <p><strong>Total Paid:</strong> ₹{details.total}</p>

      <button
        onClick={onReset}
        style={{
          marginTop: "15px",
          padding: "10px 18px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#0f4c75",
          color: "white",
          cursor: "pointer"
        }}
      >
        Book Another Ticket
      </button>
    </div>
  );
}

export default TicketSummary;
