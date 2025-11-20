// src/pages/ItemDetails.jsx
import "./ItemDetails.css";

export default function ItemDetails() {
  const item = {
    id: 1,
    name: "Lost Wallet",
    category: "Documents",
    location: "Dhaka",
    date: "2025-11-13",
    status: "Lost",
    description:
      "Black leather wallet containing NID card, some cash and bank cards. Lost near Dhanmondi Lake area.",
    contact: "017xxxxxxxx",
    image: "https://i.ibb.co/DRtRwn4/wallet.jpg",
  };

  return (
    <section className="details-container">
      <div className="details-card">
        <div className="details-img">
          <img src={item.image} alt={item.name} />
        </div>

        <div className="details-info">
          <h2>{item.name}</h2>
          <p><b>Category:</b> {item.category}</p>
          <p><b>Location:</b> {item.location}</p>
          <p><b>Date:</b> {item.date}</p>

          <p
            className={`status-tag ${
              item.status.toLowerCase() === "lost" ? "lost" : "found"
            }`}
          >
            {item.status}
          </p>

          <h3>Description</h3>
          <p className="desc-text">{item.description}</p>

          <h3>Contact Info</h3>
          <p className="contact">{item.contact}</p>

          <button className="back-btn">Back to All Items</button>
        </div>
      </div>
    </section>
  );
}
