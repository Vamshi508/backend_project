import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import "./AuthPage.css";

export default function AuthPage() {
  const [isActive, setIsActive] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", loginData);
      login(res.data.token);
      navigate("/");
    } catch {
      alert("Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", registerData);
      alert("Account created! Please login.");
      setIsActive(false);
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className={`container ${isActive ? "active" : ""}`}>
      {/* SIGN UP */}
      <div className="form-container sign-up">
        <form onSubmit={handleRegister}>
          <h1>Create Account</h1>

          <span>Use your email for registration</span>
          <input
            placeholder="Name"
            value={registerData.name}
            onChange={e =>
              setRegisterData({ ...registerData, name: e.target.value })
            }
          />
          <input
            type="email"
            placeholder="Email"
            value={registerData.email}
            onChange={e =>
              setRegisterData({ ...registerData, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Password"
            value={registerData.password}
            onChange={e =>
              setRegisterData({ ...registerData, password: e.target.value })
            }
          />
          <button>Sign Up</button>
        </form>
      </div>

      {/* SIGN IN */}
      <div className="form-container sign-in">
        <form onSubmit={handleLogin}>
          <h1>Sign In</h1>
          <span>Use your email and password</span>
          <input
            type="email"
            placeholder="Email"
            value={loginData.email}
            onChange={e =>
              setLoginData({ ...loginData, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={e =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />
          <button>Sign In</button>
        </form>
      </div>

      {/* TOGGLE */}
      <div className="toggle-container">
        <div className="toggle">
          <div className="toggle-panel toggle-left">
            <h1>Welcome Back!</h1>
            <p>Enter your details to access your account</p>
            <button
              className="hidden"
              onClick={() => setIsActive(false)}
            >
              Sign In
            </button>
          </div>

          <div className="toggle-panel toggle-right">
            <h1>Hello, Friend!</h1>
            <p>Register to start managing expenses</p>
            <button
              className="hidden"
              onClick={() => setIsActive(true)}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
