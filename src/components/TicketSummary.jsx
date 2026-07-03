import React from "react";

function TicketSummary({
  train,
  name,
  gender,
  seat
}) {
  return (
    <div className="summary">
      <h2>Ticket Summary</h2>

      <p>Train: {train.name}</p>
      <p>Passenger: {name}</p>
      <p>Gender: {gender}</p>
      <p>Seat: {seat}</p>
      <p>Fare: ₹{train.fare}</p>
    </div>
  );
}

export default TicketSummary;