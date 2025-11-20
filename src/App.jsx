import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import 'react-toastify/dist/ReactToastify.css';

// Pages
import Home from "./pages/Home.jsx";
import AllItems from "./pages/AllItems.jsx";
import AddItems from "./pages/AddItems.jsx";
import MyItems from "./pages/MyItems.jsx";
import UpdateItem from "./pages/UpdateItem.jsx";
import ItemDetails from "./pages/ItemDetails.jsx";
import AllRecovered from "./pages/AllRecovered.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Lost & Found Pages */}
        <Route path="/allItems" element={<AllItems />} />
        <Route path="/items/:id" element={<ItemDetails />} />

        {/* Private / Protected Routes */}
        <Route path="/addItems" element={<AddItems />} />
        <Route path="/myItems" element={<MyItems />} />
        <Route path="/updateItem/:id" element={<UpdateItem />} />
        <Route path="/allRecovered" element={<AllRecovered />} />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}