import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Confirmation.css";

const Confirmation = () => {

  const location = useLocation();
  const navigate = useNavigate();

//booking details sent through location.state
  const { theater, time, selectedSeats, total } = location.state || {};

  return (
    <div className="confirmation-container">

      <div className="confirmation-card">

        <h2 className="success-text">🎉 Booking Confirmed!</h2>

        <div className="ticket-details">
          <p><strong>Theater:</strong> {theater}</p>
          <p><strong>Show Time:</strong> {time}</p>
          <p><strong>Seats:</strong> {selectedSeats?.join(", ")}</p>
          <p className="total-amount">
            <strong>Total Amount:</strong> ₹{total}
          </p>
        </div>

        <button 
          className="home-btn"
          onClick={() => navigate("/")}
        >
          Back To Home
        </button>

      </div>

    </div>
  );
};

export default Confirmation;
