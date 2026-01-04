import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import SettlementList from "../components/SettlementList";

export default function Settlement() {
  const { groupId } = useParams();

  // ✅ initialize as empty array
  const [settlements, setSettlements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettlement = async () => {
      try {
        const res = await api.get(`/expenses/${groupId}/settlement`);
        setSettlements(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch settlement", err);
        setSettlements([]); // ✅ always fallback to array
      } finally {
        setLoading(false);
      }
    };

    fetchSettlement();
  }, [groupId]);

  if (loading) return <p>Calculating settlement...</p>;

  return (
    <div>
      <h2>Settlement</h2>
      <SettlementList settlements={settlements} />
    </div>
  );
}
