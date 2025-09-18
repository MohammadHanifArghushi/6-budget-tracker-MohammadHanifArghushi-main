import React, { useState, useMemo, FormEvent } from "react";
import BudgetItems from "./BudgetItems";
import "./BudgetTracker.css";

type BudgetItem = {
  id: string;
  description: string;
  amount: number;
  type: "Income" | "Expense";
  date: string;
};

const BudgetTracker: React.FC = () => {
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [type, setType] = useState<"Income" | "Expense">("Income");
  const [date, setDate] = useState("");

  const totalBalance = useMemo(() => {
    return budgetItems.reduce((sum, item) => sum + item.amount, 0);
  }, [budgetItems]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (
      !description ||
      amount === "" ||
      isNaN(Number(amount)) ||
      Number(amount) <= 0 ||
      !date
    ) {
      alert("Please enter postive amount only.");
      return;
    }

    const newAmount = type === "Expense" ? -Number(amount) : Number(amount);

    const newItem: BudgetItem = {
      id: Date.now().toString(),
      description,
      amount: newAmount,
      type,
      date,
    };

    setBudgetItems([...budgetItems, newItem]);

    setDescription("");
    setAmount("");
    setDate("");
    setType("Income");
  };

  const handleDelete = (id: string) => {
    setBudgetItems(budgetItems.filter((item) => item.id !== id));
  };

  return (
    <div className="budget-container">
      <h1>Budget Tracker</h1>
      <div className="balance-display">
        <h2>
          Total Balance:{" "}
          <span className={totalBalance >= 0 ? "income" : "expense"}>
            {totalBalance.toFixed(2)} €
          </span>
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="budget-form">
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
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value as "Income" | "Expense")}
        >
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <BudgetItems items={budgetItems} onDelete={handleDelete} />
    </div>
  );
};

export default BudgetTracker;
