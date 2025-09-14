import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
//import "../styles/RegisterUser.css";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    // Name
    if (!name) newErrors.name = "Name is required.";

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) newErrors.email = "Email is required.";
    else if (!emailRegex.test(email))
      newErrors.email = "Enter a valid email address.";

    // Mobile
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobile) newErrors.mobile = "Mobile number is required.";
    else if (!mobileRegex.test(mobile))
      newErrors.mobile = "Enter a valid 10-digit mobile number.";

    // Password
    if (!password) newErrors.password = "Password is required.";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    // Confirm password
    if (!confirmPassword) newErrors.confirmPassword = "Please confirm your password.";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = { name, email, password, mobile_no: mobile };

    try {
      const res = await fetch("http://127.0.0.1:4040/registerUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        alert("✅ User registered successfully! Your ID: " + data.user_id);
        navigate("/login"); // redirect to login page
      } else if (res.status === 403) {
        setErrors({ email: "User already registered with this email." });
      } else {
        alert("Error registering user. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Server error. Please try again.");
    }
  };

  return (
    <>
      <Header />
      <main className="container my-5">
        <div className="d-flex justify-content-center">
          <form className="border border-4 my-4 p-4 form-box" onSubmit={handleSignup}>
            <div className="bi bi-person-fill text-center fw-bold fs-3">Sign up</div>

            {/* Name */}
            <div className="mb-4 mt-4">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className="text-danger">{errors.name}</div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="form-label">Email</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="text-danger">{errors.email}</div>
            </div>

            {/* Mobile */}
            <div className="mb-4">
              <label className="form-label">Mobile Number</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter your Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
              <div className="text-danger">{errors.mobile}</div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="text-danger">{errors.password}</div>
            </div>

            {/* Confirm Password */}
            <div className="mb-4">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm your Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <div className="text-danger">{errors.confirmPassword}</div>
            </div>

            {/* Submit */}
            <div className="d-flex justify-content-center">
              <button type="submit" className="btn btn-primary w-100 mt-4">
                Sign up
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
