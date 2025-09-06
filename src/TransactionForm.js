import React, { useState } from "react";

const TransactionForm = ({ addTransaction, currency }) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10)); // yyyy-mm-dd

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || amount <= 0) return;

    addTransaction({
      id: Date.now(),
      description: description.trim(),
      amount: parseFloat(amount),
      type,
      date,
    });

    setDescription("");
    setAmount("");
    setDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        style={inputStyle}
      />
      <input
        type="number"
        placeholder={`Amount (${currency})`}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        min="0.01"
        step="0.01"
        required
        style={inputStyle}
      />
      <select value={type} onChange={(e) => setType(e.target.value)} style={selectStyle}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        max={new Date().toISOString().slice(0, 10)}
        required
        style={inputStyle}
      />
      <button type="submit" style={buttonStyle}>
        Add
      </button>
    </form>
  );
};

const formStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  margin: "1rem 0",
};

const inputStyle = {
  flex: "1 1 30%",
  padding: "0.7rem",
  marginBottom: "0.8rem",
  marginRight: "1%",
  borderRadius: "6px",
  border: "1px solid #555",
  backgroundColor: "#222",
  color: "white",
  fontSize: "1rem",
};

const selectStyle = {
  flex: "1 1 20%",
  padding: "0.7rem",
  marginBottom: "0.8rem",
  marginRight: "1%",
  borderRadius: "6px",
  border: "1px solid #555",
  backgroundColor: "#222",
  color: "white",
  fontSize: "1rem",
};

const buttonStyle = {
  flex: "1 1 15%",
  padding: "0.7rem",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#28a745",
  color: "white",
  cursor: "pointer",
  fontSize: "1rem",
};

export default TransactionForm;
