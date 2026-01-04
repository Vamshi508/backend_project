import { useState } from "react";
import api from "../api/axios";
import useUsers from "../hooks/useUsers";
import "./AddExpenseForm.css";

export default function AddExpenseForm({ groupId, onExpenseAdded }) {
  const userMap = useUsers();
  const users = Object.entries(userMap);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [participants, setParticipants] = useState([]);

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/expenses", {
      groupId,
      description,
      amount: Number(amount),
      paidBy,
      participants,
      splitType: "equal"
    });

    setDescription("");
    setAmount("");
    setPaidBy("");
    setParticipants([]);

    onExpenseAdded();
  };

  return (
    <form className="expense-form" onSubmit={submit}>
      <h3>Add Expense</h3>

      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <select value={paidBy} onChange={e => setPaidBy(e.target.value)}>
        <option value="">Paid by</option>
        {users.map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>

      <select
        multiple
        value={participants}
        onChange={e =>
          setParticipants(
            Array.from(e.target.selectedOptions).map(o => o.value)
          )
        }
      >
        {users.map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>

      <button>Add Expense</button>
    </form>
  );
}
