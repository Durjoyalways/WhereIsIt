import React, { useState } from "react";
import "./AllRecovered.css";

export default function AllRecovered() {
  const [viewMode, setViewMode] = useState("card"); // card / table

  const recoveredItems = [
    {
      id: 1,
      title: "Lost Wallet",
      category: "Documents",
      location: "Dhaka",
      date: "2025-11-13",
      recoveredBy: "Alice",
    },
    {
      id: 2,
      title: "Found Mobile",
      category: "Gadgets",
      location: "Chittagong",
      date: "2025-11-12",
      recoveredBy: "Bob",
    },
    {
      id: 3,
      title: "Lost Keys",
      category: "Other",
      location: "Khulna",
      date: "2025-11-11",
      recoveredBy: "Charlie",
    },
  ];

  return (
    <div className="recovered-container">
      <h2>All Recovered Items</h2>
      <button
        className="toggle-btn"
        onClick={() => setViewMode(viewMode === "card" ? "table" : "card")}
      >
        Switch to {viewMode === "card" ? "Table" : "Card"} View
      </button>

      {viewMode === "card" ? (
        <div className="recovered-grid">
          {recoveredItems.map((item) => (
            <div key={item.id} className="recovered-card">
              <h3>{item.title}</h3>
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Location:</strong> {item.location}</p>
              <p><strong>Date:</strong> {item.date}</p>
              <p><strong>Recovered By:</strong> {item.recoveredBy}</p>
            </div>
          ))}
        </div>
      ) : (
        <table className="recovered-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Location</th>
              <th>Date</th>
              <th>Recovered By</th>
            </tr>
          </thead>
          <tbody>
            {recoveredItems.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>{item.location}</td>
                <td>{item.date}</td>
                <td>{item.recoveredBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
