import React from "react";
import "./UpdateItem.css";

export default function UpdateItem() {
  return (
    <div className="update-item-container">
      <h2>Update Item</h2>
      <form className="update-item-form">
        <label>Title</label>
        <input type="text" placeholder="Item Title" />

        <label>Description</label>
        <textarea placeholder="Item Description"></textarea>

        <label>Category</label>
        <select>
          <option>Documents</option>
          <option>Gadgets</option>
          <option>Pets</option>
          <option>Other</option>
        </select>

        <label>Location</label>
        <input type="text" placeholder="Location" />

        <label>Date</label>
        <input type="date" />

        <label>Email</label>
        <input type="email" placeholder="Your Email" readOnly />

        <label>Name</label>
        <input type="text" placeholder="Your Name" readOnly />

        <button type="submit">Update Item</button>
      </form>
    </div>
  );
}
