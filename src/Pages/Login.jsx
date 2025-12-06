import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/Login.css";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();


    const storedUser = JSON.parse(localStorage.getItem("ICHuser"));

    if (!storedUser) {
      alert("No user registered yet!");
      return;
    }

    if (storedUser.name === name && storedUser.password === password) {
      alert("Login Successful!");
      navigate("/home");
    } else {
      alert("Incorrect Name or Password!");
    }
  };

  return (
    <>
<div className="main-div">
    
      <h1>Welcome to ICH</h1>

      <div className="reg">
        <div className="form">
          <h1 className="head">Signin</h1>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            /><br />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            /><br />

            <button type="submit" className="signin-user">Login</button>
          </form>
        </div>

        <div className="image"></div>
      </div>
      </div>
    </>
  );
}

export default Login;
