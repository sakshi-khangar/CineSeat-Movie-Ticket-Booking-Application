import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./TheaterSelection.css";

const theaters = [
  //Nagpur Theater
  { id: 1, name: "PVR Cinemas", city: "Nagpur", timings: ["10:00 AM", "1:00 PM"] },
  { id: 2, name: "Cinepolis", city: "Nagpur", timings: ["2:30 PM", "6:00 PM"] },
  { id: 3, name: "INOX", city: "Nagpur", timings: ["9:00 PM"] },

  //Mumbai Theater
  { id: 4, name: "Cinepolis: Lake Shore , Thane (EX Viviana Mall)", city: "Mumbai", timings: ["11:00 AM", "3:00 PM"] },
  { id: 5, name: "INOX Megaplex: Sky City Mall,Borivali", city: "Mumbai", timings: ["5:00 PM", "8:30 PM"] },
 
  //Pune Theater
  { id: 6, name: "PVR ICON | Pavilion Mall", city: "Pune", timings: ["12:00 PM", "4:00 PM"] },
  { id: 7,name: "City Pride Mangala Multiplex",city: "Pune", timings: ["7:00 PM" , "9:00 AM"]}
];

const Theaters = () => {
  const { id } = useParams(); // movie id (future use)
  const navigate = useNavigate();

  const selectedCity =
    localStorage.getItem("selectedCity") || "Nagpur";

  const filteredTheaters = theaters.filter(
    (theater) => theater.city === selectedCity
  );

  const handleTimeSelect = (theater, time) => {
    navigate("/seats", {
      state: {
        theater,
        time
      }
    });
  };

  return (
    <div className="theater-container">
      <h2 className="theater-title">🎬 Select Theater & Time</h2>

      {filteredTheaters.length === 0 ? (
        <p className="no-theater">
          No theaters available in {selectedCity}
        </p>
      ) : (
        filteredTheaters.map((theater) => (
          <div key={theater.id} className="theater-card">
            <h3>{theater.name} - {theater.city}</h3>

            <div className="timing-buttons">
              {theater.timings.map((time, index) => (
                <button key={index} className="time-btn" onClick={() => handleTimeSelect(theater, time)}>
                  {time}
                </button>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Theaters;
