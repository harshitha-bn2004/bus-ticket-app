import React from "react";

function BusList({ buses, onSelectBus }) {
  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Available Buses</h2>

      {buses.length === 0 ? (
        <p>No buses found for this route.</p>
      ) : (
        buses.map((bus) => (
          <div key={bus.id} className="bus-card">
            
            <h3>{bus.name}</h3>

            <p>
              <strong>Route:</strong> {bus.from} → {bus.to}
            </p>

            <p>
              <strong>Price:</strong> ₹{bus.price}
            </p>

            <button onClick={() => onSelectBus(bus)}>
              Select Seats
            </button>

          </div>
        ))
      )}
    </div>
  );
}

export default BusList;
