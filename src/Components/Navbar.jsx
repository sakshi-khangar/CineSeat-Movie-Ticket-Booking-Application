import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";  

function Navbar({
  isLoggedIn,
  userName,
  selectedCity,
  setSelectedCity,
  selectedLanguage,
  setSelectedLanguage,
  searchTerm,
  setSearchTerm
}) {

  const navigate = useNavigate();

  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);
    localStorage.setItem("selectedCity", city);
  };

  const handleLanguageChange = (e) => {
    const language = e.target.value;
    setSelectedLanguage(language);
    localStorage.setItem("selectedLanguage", language);
  };

  return (
    <nav className="navbar">

      <h2 className="logo">🎬 Movie Booking</h2>

      <div className="selectContainer">

        <input type="text" placeholder="Search Movies..." value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)}  className="searchInput"/>

        <select value={selectedCity} onChange={handleCityChange} className="select">
          <option value="Nagpur">Nagpur</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Pune">Pune</option>
        </select>

        <select value={selectedLanguage} onChange={handleLanguageChange} className="select">
          <option value="All">All</option>
          <option value="Hindi">Hindi</option>
          <option value="Marathi">Marathi</option>
          <option value="English">English</option>
        </select>

        {!isLoggedIn ? (
          <button className="signupBtn" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        ) : (
          <span className="welcome">
            Welcome, {userName} 👋
          </span>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
