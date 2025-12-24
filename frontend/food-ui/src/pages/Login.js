import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!username.trim()) {
      alert("Please enter username");
      return;
    }

    try {
      const res = await api.post("/users/login", { username });
      localStorage.setItem("user", JSON.stringify(res.data));
      navigate("/restaurants");
    } catch (err) {
      alert("Login failed. Backend not responding.");
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h1>🍔 Foodie</h1>
        <p>Discover the best food & drinks near you</p>

        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={login}>Continue</button>

        <span className="login-footer">
          By continuing, you agree to our Terms & Privacy Policy
        </span>
      </div>
    </div>
  );
}

export default Login;
