import useUsers from "../hooks/useUsers";

export default function ExpenseList({ expenses }) {
  const userMap = useUsers();

  if (!expenses.length) return <p>No expenses yet</p>;

  return (
    <ul className="expense-list">
      {expenses.map(e => (
        <li key={e._id}>
          <strong>{e.description}</strong>
          <div>
            {userMap[e.paidBy] || "Someone"} paid ₹{e.amount}
          </div>
        </li>
      ))}
    </ul>
  );
}
