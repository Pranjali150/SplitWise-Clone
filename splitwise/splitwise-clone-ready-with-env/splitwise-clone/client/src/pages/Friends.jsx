import React, { useEffect, useState } from "react";
import api from "../api";

export default function Friends() {
  const [friends, setFriends] = useState([]);
  const [email, setEmail] = useState("");

  const load = () => {
    api
      .get("/friends")
      .then((r) => setFriends(r.data.friends))
      .catch((err) => console.error("Error loading friends:", err));
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/friends/add", { email });
      setEmail("");
      load();
    } catch (err) {
      console.error("Error adding friend:", err);
      alert(err.response?.data?.error || "Failed to add friend");
    }
  };

  return (
    <div>
      <h2>Friends</h2>
      <form onSubmit={add} style={{ display: "flex", gap: 8 }}>
        <input
          placeholder="Friend's email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul style={{ marginTop: 16 }}>
        {friends.map((f) => (
          <li key={f.id}>
            {f.name} ({f.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
