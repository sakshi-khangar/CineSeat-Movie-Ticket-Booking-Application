import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Signup({ setIsLoggedIn, setUserName }) {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = () => {

    if (!formData.name || !formData.email || !formData.password) {
      alert("All fields are required!");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    setIsLoggedIn(true);
    setUserName(formData.name);   

    alert("Registration Successful!");

    navigate("/");
  };

  return (
    <div className="signup-container">
      <div className="signup-box">

        <h2 style={{color:"white"}}>Create Account</h2>

        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} />

        <input type="email" name="email" placeholder="Email" onChange={handleChange}/>

        <input type="password" name="password" placeholder="Password" onChange={handleChange} /> 

        <button onClick={handleRegister}>
          Register
        </button>

      </div>
    </div>
  );
}
 
export default Signup;
