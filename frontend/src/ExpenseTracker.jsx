import React, { useState, useEffect } from "react";

const ExpenseTracker = () => {
  const [balance, setBalance] = useState(1000);
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/expenses")
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data);
        const totalSpent = data.reduce((sum, item) => sum + item.amount, 0);
        setBalance(1000 - totalSpent);
      })
      .catch((err) => console.error("Error fetching:", err));
  }, []);

  const addExpense = async () => {
    const parsedAmount = parseFloat(amount);
    if (!description || isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Please enter a valid description and amount.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, amount: parsedAmount }),
      });

      const newExpense = await res.json();
      setTransactions((prev) => [...prev, newExpense]);
      setBalance((prev) => prev - parsedAmount);

      setDescription("");
      setAmount("");
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="balance">
        <h2>
          Balance: $<span>{balance.toFixed(2)}</span>
        </h2>
      </div>
      <div className="transactions">
        <h2>Transactions</h2>
        <ul>
          {transactions.map((transaction, index) => (
            <li key={transaction._id || index}>
              {transaction.description} - ${transaction.amount.toFixed(2)}
            </li>
          ))}
        </ul>
      </div>
      <div className="add-expense">
        <h2>Add Expense</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <label>Description:</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <label>Amount:</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <button type="button" onClick={addExpense}>
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExpenseTracker;