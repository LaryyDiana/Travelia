import "./index.css";
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom"; // <- adaugat Navigate

import Nav from "./Components/Nav/Nav";
import Footer from "./Components/Footer/Footer";

import Login from "./Components/Pages/Login";
import Register from "./Components/Pages/Register";
import Index from "./Components/Pages/Index";

import { CartProvider } from "./context/CartContext";
import TourListPage from "./Components/Pages/Tours";
import HotelDetailPage from "./Components/Pages/Hotels";
import TransportDetailPage from "./Components/Pages/Transports";
import ContactSection from "./Components/Pages/Contact";
import BlogSection from "./Components/Pages/Blog";
import Restaurants from "./Components/Pages/Restaurant";
import CartPage from "./Components/Pages/Cart";
import BookingConfirmation from "./Components/Pages/Tour_Booking_Summery";
import About from "./Components/Pages/About";
import TourDetailPage from "./Components/Pages/TourDetail";
function App() {
  const [isLogged, setIsLogged] = useState(
    localStorage.getItem("logged") === "true",
  );

  return (
    <CartProvider>
      {/* Nav apare mereu, dar adaptează ce se afișează */}
      <Nav isLogged={isLogged} />

      <div className="app-content">
        <Routes>
          {/* PUBLIC */}
          <Route path="/login" element={<Login setIsLogged={setIsLogged} />} />
          <Route path="/register" element={<Register />} />

          {/* PROTEJATE */}
          <Route
            path="/"
            element={isLogged ? <Index /> : <Navigate to="/login" />}
          />
          <Route
            path="/tours"
            element={isLogged ? <TourListPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/TourDetails/:id"
            element={isLogged ? <TourDetailPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/cart"
            element={isLogged ? <CartPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/Tour_Booking_Summery"
            element={
              isLogged ? <BookingConfirmation /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/hotels"
            element={isLogged ? <HotelDetailPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/transport"
            element={
              isLogged ? <TransportDetailPage /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/restaurants"
            element={isLogged ? <Restaurants /> : <Navigate to="/login" />}
          />
          <Route
            path="/about"
            element={isLogged ? <About /> : <Navigate to="/login" />}
          />
          <Route
            path="/blog"
            element={isLogged ? <BlogSection /> : <Navigate to="/login" />}
          />
          <Route
            path="/contact"
            element={isLogged ? <ContactSection /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>

      <Footer />
    </CartProvider>
  );
}
export default App;
