import React from "react";

const TransactionList = ({ transactions, deleteTransaction, currency }) => (
  <div>
    <h3>Transactions:</h3>
    <ul style={listStyle}>
      {transactions.length === 0 && <li>No transactions yet.</li>}
      {transactions.map((t) => (
        <li key={t.id} style={transactionStyle}>
          <span>
            <strong>{t.description}</strong>{" "}
            <span style={{ color: t.type === "income" ? "#4caf50" : "#f44336" }}>
              {t.type === "income" ? "+" : "-"}
              {currency}
              {t.amount.toFixed(2)}
            </span>
          </span>
          <button style={deleteButtonStyle} onClick={() => deleteTransaction(t.id)} aria-label="Delete transaction">
            Delete
          </button>
        </li>
      ))}
    </ul>
  </div>
);

const listStyle = {
  listStyle: "none",
  paddingLeft: 0,
  marginTop: "1rem",
};

const transactionStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  backgroundColor: "#222",
  color: "white",
  padding: "0.75rem 1rem",
  borderRadius: "8px",
  marginBottom: "0.8rem",
};

const deleteButtonStyle = {
  backgroundColor: "#f44336",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
  padding: "0.3rem 0.7rem",
};

export default TransactionList;

