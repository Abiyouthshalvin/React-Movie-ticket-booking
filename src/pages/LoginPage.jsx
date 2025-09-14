import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuth } from "../components/Auth"; // ✅ use global auth
import "../styles/LoginUser.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth(); // ✅ get login from context

  // if user was redirected, save where they came from
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();

    // Reset errors
    setErrorEmail("");
    setErrorPassword("");
    setMessage("");

    let isValid = true;
    if (!email) {
      setErrorEmail("Email is required.");
      isValid = false;
    }
    if (!password) {
      setErrorPassword("Password is required.");
      isValid = false;
    }
    if (!isValid) return;

    try {
      const res = await fetch("http://127.0.0.1:4040/loginUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        console.log("Login response:", data);

        setMessage(`✅ Login Successful! Welcome ${data.name}`);

        // Save clean values in AuthContext + localStorage
        login({
          user_id: String(data.user_id), // convert to string just for consistency
          name: data.name,
        });

        // Redirect after 1 sec
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1000);
      } else if (res.status === 400) {
        setMessage("Email and Password are required.");
      } else if (res.status === 401) {
        setMessage("Invalid Email or Password.");
      } else {
        setMessage("Error logging in. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setMessage("Server error. Please try again.");
    }
  };

  return (
    <>
      <Header />
      <section>
        <div className="d-flex justify-content-center mt-4 bg-light">
          <form
            className="border border-4 my-4 p-4 form-box"
            onSubmit={handleLogin}
          >
            <div id="login-message" className="text-center mb-3 text-success">
              {message}
            </div>
            <div className="bi bi-person-fill text-center fw-bold fs-3">
              Sign in
            </div>

            {/* Email */}
            <div className="mb-4 mt-4">
              <label className="form-label">Email</label>
              <input
                type="text"
                id="email"
                placeholder="Enter your Email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <small className="text-danger">{errorEmail}</small>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your Password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <small className="text-danger">{errorPassword}</small>
            </div>

            <div className="p-2">
              <Link to="/Signup" className="text-decoration-none">
                New User?
              </Link>
            </div>

            <div className="d-flex justify-content-center">
              <button type="submit" className="btn btn-primary w-100 mt-4">
                Sign in
              </button>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}
