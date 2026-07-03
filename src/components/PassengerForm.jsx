import React from "react";

function PassengerForm({
  name,
  setName,
  gender,
  setGender
}) {
  return (
    <>
      <input
        type="text"
        placeholder="Passenger Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      >
        <option value="">
          Select Gender
        </option>

        <option>Male</option>
        <option>Female</option>
      </select>
    </>
  );
}

export default PassengerForm;