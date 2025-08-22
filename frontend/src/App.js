import React, { useEffect, useState } from "react";
import axios from "axios";
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = async () => {
    if (!description || !amount) return;
    const res = await axios.post("http://localhost:5000/expenses", { description, amount });
    setExpenses([...expenses, res.data]);
    setDescription("");
    setAmount("");
  };

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/expenses/${id}`);
    setExpenses(expenses.filter(exp => exp._id !== id));
  };

  const balance = expenses.reduce((total, exp) => total - exp.amount, 1000);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="balance">Balance: ${balance.toFixed(2)}</div>

      <div className="transactions">
        <h3>Transactions</h3>
        {expenses.map(exp => (
          <div key={exp._id} className="transaction">
            {exp.description} - ${exp.amount}
            <button onClick={() => deleteExpense(exp._id)}>Delete</button>
          </div>
        ))}
      </div>

      <div className="add-expense">
        <h3>Add Expense</h3>
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addExpense}>Add Expense</button>
      </div>
    </div>
  );
}

export default App;
