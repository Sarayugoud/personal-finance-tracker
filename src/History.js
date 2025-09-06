import React, { useState } from "react";

const History = ({ transactions, currency }) => {
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const filtered = transactions.filter(
    (t) =>
      t.description.toLowerCase().includes(search.toLowerCase()) &&
      (!filterDate || t.date === filterDate)
  );

  const containerStyle = {
    minHeight: "100vh",
    padding: "2rem",
    backgroundColor: "#121212",
    color: "white",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

 const cardStyle = {
    maxWidth: "720px",
    margin: "2rem auto",
    backgroundColor:"#121212",
    borderRadius: "16px",
    padding: "2rem",
    boxShadow: "0 0 30px rgba(0,0,0,0.9)",
 };


  const filterContainer = {
    display: "flex",
    gap: "1rem",
    marginBottom: "1rem",
    flexWrap: "wrap",
  };

  const inputStyle = {
    padding: "0.6rem",
    borderRadius: "8px",
    border: "none",
    fontSize: "1.1rem",
    flexGrow: 1,
    minWidth: "180px",
  };

  const clearButton = {
    padding: "0.6rem 1rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#f44336",
    color: "white",
    cursor: "pointer",
  };

  const listStyle = {
    listStyle: "none",
    padding: 0,
    marginTop: "1rem",
    maxHeight: "50vh",
    overflowY: "auto",
  };

  const transactionStyle = {
    backgroundColor: "#333",
    padding: "0.7rem 1rem",
    borderRadius: "8px",
    marginBottom: "0.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2>Transaction History</h2>
        <div style={filterContainer}>
          <input
            type="text"
            placeholder="Search description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={inputStyle}
          />
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            style={inputStyle}
            max={new Date().toISOString().slice(0,10)}
          />
          <button
            onClick={() => {
              setSearch("");
              setFilterDate("");
            }}
            style={clearButton}
          >
            Clear
          </button>
        </div>
        <ul style={listStyle}>
          {filtered.length === 0 && <li>No matching transactions.</li>}
          {filtered.map((t) => (
            <li key={t.id} style={transactionStyle}>
              <span>
                <strong>{t.description}</strong> &ndash; {currency}{t.amount.toFixed(2)}
              </span>
              <span>{t.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default History;
