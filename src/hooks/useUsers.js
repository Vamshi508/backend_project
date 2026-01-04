import { useEffect, useState } from "react";
import api from "../api/axios";

export default function useUsers() {
  const [userMap, setUserMap] = useState({});

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");

        const map = {};
        res.data.forEach(user => {
          map[user._id] = user.name;
        });

        setUserMap(map);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    };

    fetchUsers();
  }, []);

  return userMap;
}
