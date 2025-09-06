import React from "react";
import { Link } from "react-router-dom";

const Header = ({ currency, setCurrency }) => (
  <header style={headerStyle}>
    <h1>Personal Finance Tracker</h1>
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/history" style={linkStyle}>History</Link>
      <Link to="/analyse" style={linkStyle}>Analyse</Link>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        style={selectStyle}
        aria-label="Select currency"
      >
        <option value="₹">Rupee (₹)</option>
        <option value="$">Dollar ($)</option>
        <option value="€">Euro (€)</option>
        <option value="£">Pound (£)</option>
        <option value="¥">Yen (¥)</option>
      </select>
    </nav>
  </header>
);

const headerStyle = {
  background:
    "linear-gradient(90deg, #3a3a3a, #1f1f1f)",
  padding: "1rem 2rem",
  color: "white",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderRadius: "0 0 12px 12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.7)",
};

const navStyle = {
  display: "flex",
  alignItems: "center",
  gap: "1.2rem",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "1.1rem",
};

const selectStyle = {
  padding: "0.3rem 0.8rem",
  borderRadius: "6px",
  border: "none",
  fontSize: "1rem",
  cursor: "pointer",
};

export default Header;
