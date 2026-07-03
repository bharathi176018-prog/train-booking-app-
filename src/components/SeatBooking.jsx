import React from "react";

function SeatBooking({
  seat,
  setSeat
}) {
  return (
    <select
      value={seat}
      onChange={(e) => setSeat(e.target.value)}
    >
      <option value="">
        Select Seat
      </option>

      {[...Array(72)].map((_, i) => (
        <option key={i}>
          S{i + 1}
        </option>
      ))}
    </select>
  );
}

export default SeatBooking;