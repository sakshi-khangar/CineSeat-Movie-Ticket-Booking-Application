import React, { useState } from "react";
// npm i react-router
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Signup from "./Pages/Signup";
import TheaterSelection from "./Pages/TheaterSelection";
import SeatSelection from "./Pages/SeatSelection";
import Confirmation from "./Pages/Confirmation";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");   

  const [selectedCity, setSelectedCity] = useState("Nagpur");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <BrowserRouter>

      <Navbar
        isLoggedIn={isLoggedIn}
        userName={userName}        
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Routes>
        <Route path="/" element={<Home isLoggedIn={isLoggedIn} selectedCity={selectedCity} selectedLanguage={selectedLanguage} searchTerm={searchTerm}/>}/>
  
        <Route path="/signup" element={<Signup setIsLoggedIn={setIsLoggedIn} setUserName={setUserName}/>}/>

        <Route path="/theaters/:id" element={<TheaterSelection isLoggedIn={isLoggedIn} />}/>

        <Route path="/seats" element={<SeatSelection />} />

        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
