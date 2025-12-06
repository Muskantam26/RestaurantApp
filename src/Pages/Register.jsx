import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/Register.css";

function Register() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    
    const userData = {
      name,
      number,
      password
    };

    localStorage.setItem("ICHuser", JSON.stringify(userData));

    alert("User Registered Successfully!");
    navigate("/login");
  };

  return (
    <>
    <div className="main-div">
      <h1>Welcome User</h1>

      <div className="reg">
        <div className="form">
          <h1 className="head">Register</h1>

          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)} 
            /><br />

            <input 
              type="number" 
              placeholder="Enter your number"
              value={number}
              onChange={(e) => setNumber(e.target.value)} 
            /><br />

            <input 
              type="password" 
              placeholder="Create strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
            /><br />

            <button type="submit" className='signup-user'>Register</button>
          </form>

        </div>
        <div className="image"></div>
      </div>
      </div>
    </>
  );
}
export default Register;
