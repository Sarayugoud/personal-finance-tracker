import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import Dashboard from "./Dashboard";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import History from "./History";
import Analyse from "./Analyse";

const appContainerStyle = {
  minHeight: "100vh",
  width: "100vw",
  padding: "2rem 3rem",
  boxSizing: "border-box",
  backgroundColor: "#000000",
  display: "flex",
  flexDirection: "column",
  color: "white",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem("currency") || "₹";
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("currency", currency);
  }, [currency]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div style={appContainerStyle}>
      <Header currency={currency} setCurrency={setCurrency} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Dashboard transactions={transactions} currency={currency} />
              <TransactionForm addTransaction={addTransaction} currency={currency} />
              <TransactionList transactions={transactions} deleteTransaction={deleteTransaction} currency={currency} />
            </>
          }
        />
        <Route path="/history" element={<History transactions={transactions} currency={currency} />} />
        <Route path="/analyse" element={<Analyse transactions={transactions} currency={currency} />} />
      </Routes>
    </div>
  );
}

export default App;




