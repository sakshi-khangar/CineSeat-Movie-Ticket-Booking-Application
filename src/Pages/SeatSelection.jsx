import React, { useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./SeatSelection.css";

const SeatSelection = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const { theater, time } = location.state || {};

  // [] this stores selected city in array
  const [selectedSeats, setSelectedSeats] = useState([]);

  //this define seats row 
  const seatLayout = [
    { row: "A", type: "silver", price: 150 },
    { row: "B", type: "silver", price: 150 },
    { row: "C", type: "gold", price: 250 },
    { row: "D", type: "gold", price: 250 },
    { row: "E", type: "platinum", price: 400 }
  ];


  //flatmap :- combines all rows into one array.
  const allSeats = seatLayout.flatMap(row =>
    [...Array(8)].map((_, i) => row.row + (i + 1))
  );

  // Booked Seats
  const bookedSeats = useMemo(() => {

    const savedSeats = localStorage.getItem("bookedSeats");


    if (savedSeats) {
      return JSON.parse(savedSeats);
    }


    const shuffled = [...allSeats].sort(() => 0.5 - Math.random());
    const randomSeats = shuffled.slice(0, 5);

    localStorage.setItem("bookedSeats", JSON.stringify(randomSeats));
    return randomSeats;
// []) :- empty dependency runs only once on first render
  }, []);

  if (!theater || !time) {
    return <h2 style={{ padding: "40px" }}>No show selected</h2>;
  }

  const toggleSeat = (seatId) => {

    if (bookedSeats.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {

      if (selectedSeats.length >= 4) {
        alert("Maximum 4 seats allowed!");
        return;
      }

      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateTotal = () => {
    let total = 0;

    selectedSeats.forEach(seat => {
      const row = seat.charAt(0);
      const foundRow = seatLayout.find(r => r.row === row);
      total += foundRow.price;
    });

    return total;
  };

  const handleConfirm = () => {

    if (selectedSeats.length === 0) {
      alert("Please select at least 1 seat");
      return;
    }

    navigate("/confirmation", {
      state: {
        theater: theater.name + " - " + theater.city,
        time,
        selectedSeats,
        total: calculateTotal()
      }
    });
  };

  return (
    <div className="seat-container">

      <h2>🎟 Select Your Seats</h2>

      <p><strong>Theater:</strong> {theater.name} - {theater.city}</p>
      <p><strong>Time:</strong> {time}</p>

      <div className="screen">SCREEN</div>

      <div className="hall">
        {seatLayout.map((rowData, rowIndex) => (
          <div key={rowIndex} className="seat-row">

            <span className="row-label">{rowData.row}</span>

            {[...Array(8)].map((_, i) => {
              const seatId = rowData.row + (i + 1);

              return (
                <div key={seatId} className={`seat ${rowData.type}
                  ${selectedSeats.includes(seatId) ? "selected" : ""}
                  ${bookedSeats.includes(seatId) ? "booked" : ""}`}
                  onClick={() => toggleSeat(seatId)}
                  >
                  {i + 1}
                </div>
              );
            })}

          </div>
        ))}
      </div>

      <div className="legend">
        <div><span className="box silver"></span> Silver ₹150</div>
        <div><span className="box gold"></span> Gold ₹250</div>
        <div><span className="box platinum"></span> Platinum ₹400</div>
        <div><span className="box booked"></span> Booked</div>
      </div>

      {selectedSeats.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h3>Seats: {selectedSeats.join(", ")}</h3>
          <h3>Total: ₹{calculateTotal()}</h3>

          <button className="confirm-btn" onClick={handleConfirm}>
            Confirm Booking
          </button>
        </div>
      )}

    </div>
  );
};

export default SeatSelection;
