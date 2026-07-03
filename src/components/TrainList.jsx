import React from "react";

function TrainList({ trains, selectTrain }) {
  return (
    <div>
      {trains.map((train) => (
        <div className="card" key={train.id}>
          <h3>{train.name}</h3>

          <p>Train No: {train.trainNo}</p>

          <p>
            {train.from} → {train.to}
          </p>

          <p>Time: {train.time}</p>

          <p>Fare: ₹{train.fare}</p>

          <button
            onClick={() => selectTrain(train)}
          >
            Select Train
          </button>
        </div>
      ))}
    </div>
  );
}

export default TrainList;