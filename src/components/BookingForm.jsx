import React, { useState } from "react";

const BookingForm = ({ bus, seats, onComplete }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete({ name, email, bus, seats });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Booking for {bus.name}</h3>
      <p>Seats: {seats.join(", ")}</p>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Confirm Booking</button>
    </form>
  );
};

export default BookingForm;
