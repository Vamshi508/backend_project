import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AddExpenseForm from "../components/AddExpenseForm";
import ExpenseList from "../components/ExpenseList";

export default function GroupExpenses() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await api.get(`/expenses/${groupId}`);
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, [groupId]);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Group Expenses</h2>
        <button
          className="secondary"
          onClick={() => navigate(`/groups/${groupId}/settlement`)}
        >
          Settlement
        </button>
      </div>

      <div className="card">
        <AddExpenseForm
          groupId={groupId}
          onExpenseAdded={fetchExpenses}
        />
      </div>

      <div className="card">
        <ExpenseList expenses={expenses} />
      </div>
    </div>
  );
}
