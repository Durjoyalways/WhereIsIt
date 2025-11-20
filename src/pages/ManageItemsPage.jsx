// src/pages/ManageItemsPage.jsx
import React from "react";
import "./ManageItemsPage.css"; // Import the CSS for this page

export default function ManageItemsPage() {
  // Example items (replace with dynamic data later)
  const items = [
    { id: 1, title: "Lost Wallet", category: "Documents", location: "Dhaka", status: "Lost" },
    { id: 2, title: "Found Mobile", category: "Gadgets", location: "Chittagong", status: "Found" },
    { id: 3, title: "Lost Keys", category: "Other", location: "Khulna", status: "Lost" },
  ];

  return (
    <div className="manage-items-container">
      <h1 className="page-title">Manage My Items</h1>

      {items.length === 0 ? (
        <p className="no-items">No items found. Add some items first!</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.location}</td>
                  <td>{item.status}</td>
                  <td className="actions">
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
