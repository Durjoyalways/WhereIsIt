// src/pages/AddItems.jsx
import { useState } from "react";
import "./AddItems.css";

export default function AddItems() {
  const [formData, setFormData] = useState({
    itemType: "",
    itemName: "",
    category: "",
    location: "",
    date: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    alert("Item added successfully!");
  };

  return (
    <section className="add-container">
      <div className="add-box">
        <h2>Add Lost / Found Item</h2>

        <form onSubmit={handleSubmit}>
          {/* Item Type */}
          <label>Item Type</label>
          <select name="itemType" required onChange={handleChange}>
            <option value="">Select Type</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>

          {/* Item Name */}
          <label>Item Name</label>
          <input
            type="text"
            name="itemName"
            required
            placeholder="Enter item name"
            onChange={handleChange}
          />

          {/* Category */}
          <label>Category</label>
          <select name="category" required onChange={handleChange}>
            <option value="">Select Category</option>
            <option value="documents">Documents</option>
            <option value="gadgets">Gadgets</option>
            <option value="clothes">Clothes</option>
            <option value="wallet">Wallet</option>
            <option value="other">Other</option>
          </select>

          {/* Location */}
          <label>Location</label>
          <input
            type="text"
            name="location"
            required
            placeholder="Where was it lost or found?"
            onChange={handleChange}
          />

          {/* Date */}
          <label>Date</label>
          <input type="date" name="date" required onChange={handleChange} />

          {/* Description */}
          <label>Description</label>
          <textarea
            name="description"
            rows="4"
            required
            placeholder="Describe the item..."
            onChange={handleChange}
          ></textarea>

          {/* Image Upload */}
          <label>Upload Image</label>
          <input type="file" name="image" accept="image/*" onChange={handleChange} />

          {/* Submit */}
          <button type="submit" className="submit-btn">
            Add Item
          </button>
        </form>
      </div>
    </section>
  );
}
