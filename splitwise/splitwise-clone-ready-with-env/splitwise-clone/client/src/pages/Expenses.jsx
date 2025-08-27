import React, { useEffect, useState } from "react";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchExpenses() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/expenses`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch expenses");
        }

        const data = await res.json();
        setExpenses(data);
      } catch (err) {
        setError(err.message);
        console.error("Fetch expenses error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchExpenses();
  }, []);

  if (loading) return <p>Loading expenses...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      <h2>Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        <ul>
          {expenses.map((exp) => (
            <li key={exp.id}>
              {exp.description} - ₹{exp.amount} ({exp.category})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Expenses;
