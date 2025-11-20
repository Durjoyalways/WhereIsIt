import React from "react";
import "./AllItems.css";

export default function AllItems() {
  // Example static data (পরবর্তীতে API থেকে fetch হবে)
  const items = [
    {
      id: 1,
      title: "Lost Wallet",
      category: "Documents",
      location: "Dhaka",
      date: "2025-11-13",
      type: "Lost",
    },
    {
      id: 2,
      title: "Found Mobile",
      category: "Gadgets",
      location: "Chittagong",
      date: "2025-11-12",
      type: "Found",
    },
    {
      id: 3,
      title: "Lost Keys",
      category: "Other",
      location: "Khulna",
      date: "2025-11-11",
      type: "Lost",
    },
  ];

  return (
    <div className="all-items-container">
      <h2>All Lost & Found Items</h2>
      <div className="items-grid">
        {items.map((item) => (
          <div key={item.id} className="item-card">
            <h3>{item.title}</h3>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Location:</strong> {item.location}</p>
            <p><strong>Date:</strong> {item.date}</p>
            <button className="view-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}
