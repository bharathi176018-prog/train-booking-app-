import React, { useState } from "react";
import trainsData from "../data/trains";

import RouteSelector from "../components/RouteSelector";
import TrainList from "../components/TrainList";
import PassengerForm from "../components/PassengerForm";
import SeatBooking from "../components/SeatBooking";
import TicketSummary from "../components/TicketSummary";
import IndiaMap from "../components/IndiaMap";

function Booking() {
  const cities = [
    "Chennai",
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Kolkata"
  ];

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const [train, setTrain] = useState(null);

  const [name, setName] = useState("");
  const [gender, setGender] = useState("");

  const [seat, setSeat] = useState("");

  const filtered =
    trainsData.filter(
      (t) =>
        t.from === from &&
        t.to === to
    );

  return (
    <div className="container">
      <IndiaMap />

      <h2>Search Train</h2>

      <RouteSelector
        cities={cities}
        from={from}
        to={to}
        setFrom={setFrom}
        setTo={setTo}
      />

      <input
        type="date"
        value={date}
        onChange={(e) =>
          setDate(e.target.value)
        }
      />

      <TrainList
        trains={filtered}
        selectTrain={setTrain}
      />

      {train && (
        <>
          <PassengerForm
            name={name}
            setName={setName}
            gender={gender}
            setGender={setGender}
          />

          <SeatBooking
            seat={seat}
            setSeat={setSeat}
          />

          <TicketSummary
            train={train}
            name={name}
            gender={gender}
            seat={seat}
          />
        </>
      )}
    </div>
  );
}

export default Booking;