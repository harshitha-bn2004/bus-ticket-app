import React, { useState } from "react";

function SearchForm({ onSearch }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    onSearch(from, to);
  };

  return (
    <div className="header">
      <h1>Bus Ticket Booking</h1>

      <form className="search-box" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          required
        />

        <button type="submit">
          Search Buses
        </button>
      </form>
    </div>
  );
}

export default SearchForm;
