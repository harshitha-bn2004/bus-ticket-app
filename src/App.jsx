import React, { useState } from "react";
import "./App.css";
import SearchForm from "./components/SearchForm";
import BusList from "./components/BusList";
import SeatSelection from "./components/SeatSelection";
import TicketSummary from "./components/TicketSummary";
import busesData from "./data/buses";

function App() {
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [searched, setSearched] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleSearch = (from, to) => {
    const results = busesData.filter(
      (bus) =>
        bus.from.toLowerCase() === from.toLowerCase() &&
        bus.to.toLowerCase() === to.toLowerCase()
    );

    setFilteredBuses(results);
    setSearched(true);
    setSelectedBus(null);
    setBookingDetails(null);
  };

  return (
    <div className="main-container">

      {!bookingDetails && (
        <SearchForm onSearch={handleSearch} />
      )}

      {searched && !selectedBus && !bookingDetails && (
        <BusList
          buses={filteredBuses}
          onSelectBus={setSelectedBus}
        />
      )}

      {selectedBus && !bookingDetails && (
        <SeatSelection
          bus={selectedBus}
          onBack={() => setSelectedBus(null)}
          onConfirm={(details) => setBookingDetails(details)}
        />
      )}

      {bookingDetails && (
        <TicketSummary
          details={bookingDetails}
          onReset={() => {
            setBookingDetails(null);
            setSelectedBus(null);
            setSearched(false);
          }}
        />
      )}

    </div>
  );
}

export default App;
