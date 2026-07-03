import React from "react";

function RouteSelector({
  cities,
  from,
  to,
  setFrom,
  setTo
}) {
  return (
    <>
      <select
        value={from}
        onChange={(e) => setFrom(e.target.value)}
      >
        <option value="">Select From City</option>

        {cities.map((city) => (
          <option key={city}>{city}</option>
        ))}
      </select>

      <select
        value={to}
        onChange={(e) => setTo(e.target.value)}
      >
        <option value="">Select To City</option>

        {cities.map((city) => (
          <option key={city}>{city}</option>
        ))}
      </select>
    </>
  );
}

export default RouteSelector;