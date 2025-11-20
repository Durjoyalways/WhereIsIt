import React from "react";
import "./Home.css";

const latestItems = [
  { id: 1, type: "Lost Wallet", category: "Documents", location: "Dhaka", date: "2025-11-13" },
  { id: 2, type: "Found Mobile", category: "Gadgets", location: "Chittagong", date: "2025-11-12" },
  { id: 3, type: "Lost Keys", category: "Other", location: "Khulna", date: "2025-11-11" },
  { id: 4, type: "Found Backpack", category: "Other", location: "Sylhet", date: "2025-11-10" },
  { id: 5, type: "Lost Watch", category: "Gadgets", location: "Barishal", date: "2025-11-09" },
  { id: 6, type: "Found ID Card", category: "Documents", location: "Rajshahi", date: "2025-11-08" },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Banner / Hero */}
      <section
        className="hero-section"
        style={{
          background: "linear-gradient(to right, #ff7e5f, #feb47b)",
        }}
      >
        <div className="hero-content">
          <h1>Welcome to WhereIsIt</h1>
          <p>Find or report lost items easily</p>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=800&q=80"
            alt="Banner"
          />
        </div>
      </section>

      {/* Latest Lost & Found Items */}
      <section className="latest-items">
        <h2>Latest Lost & Found Items</h2>
        <div className="items-grid">
          {latestItems.map((item) => (
            <div key={item.id} className="item-card">
              <h3>{item.type}</h3>
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Location:</strong> {item.location}</p>
              <p><strong>Date:</strong> {item.date}</p>
              <button className="view-btn">View Details</button>
            </div>
          ))}
        </div>
        <div className="see-all-btn-container">
          <button className="see-all-btn">See All Items</button>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step-card">
            <h3>Report Lost Items</h3>
            <p>Submit a detailed description of your lost items for others to find.</p>
          </div>
          <div className="step-card">
            <h3>Browse Found Items</h3>
            <p>Check recently found items and claim yours quickly.</p>
          </div>
          <div className="step-card">
            <h3>Tips for Finding Items</h3>
            <p>Use accurate descriptions and clear photos to increase recovery chances.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
