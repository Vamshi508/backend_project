import useUsers from "../hooks/useUsers";
import "./SettlementList.css";

export default function SettlementList({ settlements = [] }) {
  const userMap = useUsers();

  if (!settlements.length) {
    return <p>All expenses are settled 🎉</p>;
  }

  return (
    <ul className="settlement-list">
      {settlements.map((s, i) => (
        <li key={i}>
          {userMap[s.from] || s.from} pays{" "}
          {userMap[s.to] || s.to} ₹{s.amount}
        </li>
      ))}
    </ul>
  );
}
