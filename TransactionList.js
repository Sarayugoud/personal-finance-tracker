import React from "react";

const TransactionList = ({ transactions }) => {
  return (
    <div>
      <h3>Transactions:</h3>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {transactions.map((t) => (
          <li key={t.id} style={{ marginBottom: "0.5rem" }}>
            <strong>{t.description}</strong>{" "}
            <span
              style={{
                color: t.type === "income" ? "green" : "red",
                float: "right",
              }}
            >
              {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
