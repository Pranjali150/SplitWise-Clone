import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard() {
  const [data, setData] = useState({ balances: {}, transfers: [] });

  useEffect(() => {
    api.get('/balances').then((r) => setData(r.data));
  }, []);

  const totalOwed = Object.values(data.balances)
    .filter((v) => v < 0)
    .reduce((a, b) => a + b, 0) * -1;

  const totalLent = Object.values(data.balances)
    .filter((v) => v > 0)
    .reduce((a, b) => a + b, 0);

  const total = (totalOwed + totalLent).toFixed(2);

  // 🔹 Logout function
  const handleLogout = () => {
    localStorage.removeItem('token'); // token hatao
    window.location.href = '/login';  // login page pe bhejo
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Dashboard</h2>
        <button onClick={handleLogout} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
        <Card title="Total owed" value={`₹${totalOwed.toFixed(2)}`} />
        <Card title="Total lent" value={`₹${totalLent.toFixed(2)}`} />
        <Card title="Total volume" value={`₹${total}`} />
      </div>

      <h3 style={{ marginTop: 24 }}>Suggested settlements</h3>
      <ul>
        {data.transfers.map((t, i) => (
          <li key={i}>
            User {t.from} → User {t.to}: ₹{t.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{ border: '1px solid #eee', padding: 16, borderRadius: 12, minWidth: 160 }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{title}</div>
      <div style={{ fontSize: 20, fontWeight: 600 }}>{value}</div>
    </div>
  );
}
