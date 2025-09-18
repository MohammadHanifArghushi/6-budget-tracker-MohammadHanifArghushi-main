import React from "react";

type BudgetItem = {
  id: string;
  description: string;
  amount: number;
  type: "Income" | "Expense";
  date: string;
};

type BudgetItemsProps = {
  items: BudgetItem[];
  onDelete: (id: string) => void;
};

const BudgetItems: React.FC<BudgetItemsProps> = ({ items, onDelete }) => {
  return (
    <div className="table-container">
      {items.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.description}</td>
                <td>{item.amount.toFixed(2)}</td>
                <td>{item.date}</td>
                <td>
                  <button onClick={() => onDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No items to display.</p>
      )}
    </div>
  );
};

export default BudgetItems;
