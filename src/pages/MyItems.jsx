// src/pages/MyItems.jsx
import "./MyItems.css";

export default function MyItems() {
  const items = [
    {
      id: 1,
      name: "Lost Wallet",
      category: "Documents",
      location: "Dhaka",
      date: "2025-11-13",
      status: "Lost",
      image: "https://i.ibb.co/DRtRwn4/wallet.jpg",
    },
    {
      id: 2,
      name: "Found Mobile",
      category: "Gadgets",
      location: "Chittagong",
      date: "2025-11-12",
      status: "Found",
      image: "https://i.ibb.co/hLz2Q9n/mobile.jpg",
    },
  ];

  return (
    <section className="my-items-container">
      <h2 className="title">My Added Items</h2>

      <div className="items-grid">
        {items.map((item) => (
          <div className="item-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="item-info">
              <h3>{item.name}</h3>
              <p><b>Category:</b> {item.category}</p>
              <p><b>Location:</b> {item.location}</p>
              <p><b>Date:</b> {item.date}</p>
              <p className={`status ${item.status.toLowerCase()}`}>{item.status}</p>
            </div>

            <div className="card-actions">
              <button className="view-btn">View</button>
              <button className="edit-btn">Edit</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
