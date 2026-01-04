import { useState } from "react";
import api from "../api/axios";
import "./CreateGroup.css";

export default function CreateGroup({ onGroupCreated }) {
  const [name, setName] = useState("");
  const [members, setMembers] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const membersArray = members.split(",").map(m => m.trim());
    await api.post("/groups", { name, members: membersArray });
    setName("");
    setMembers("");
    onGroupCreated();
  };

  return (
    <form onSubmit={submit} className="create-group-form">
      <h3>Create Group</h3>
      <input
        placeholder="Group name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Member IDs (comma separated)"
        value={members}
        onChange={e => setMembers(e.target.value)}
      />
      <button className="button">Create</button>
    </form>
  );
}
