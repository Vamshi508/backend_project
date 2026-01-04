import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import CreateGroup from "../components/CreateGroup";
import "./Groups.css";

export default function Groups() {
  const [groups, setGroups] = useState([]);
  const navigate = useNavigate();

  const fetchGroups = async () => {
    const res = await api.get("/groups");
    setGroups(res.data);
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h2>My Groups</h2>
      </div>

      <div className="card">
        <CreateGroup onGroupCreated={fetchGroups} />
      </div>

      <div className="card">
        {groups.length === 0 ? (
          <p>No groups yet</p>
        ) : (
          <ul className="group-list">
            {groups.map(g => (
              <li
                key={g._id}
                onClick={() => navigate(`/groups/${g._id}`)}
              >
                {g.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
