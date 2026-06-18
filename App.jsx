import React, { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import AdminRoute from "./Auth/AdminRoute";
import Home from "./Home/home";
import Ourmenu from "./Menu/ourmenu";
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import About from "./Menu/About";
import Nav from "./Home/Nav";
import CartPopup from "./Menu/Cartpopup";
import ReviewSection from "./Reviews/ReviewSection";
import OrderForm from "./Menu/OrderForm";
import Checkout from "./Menu/Checkout";
import ViewOrders from "./Menu/ViewOrders";
import MyOrders from "./Menu/MyOrders";
import PrivateRoute from "./Auth/PrivateRoute";

function App() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);

  const location = useLocation();
const user = JSON.parse(localStorage.getItem("user") || "null");
  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const handleCartClick = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setShowCart(!showCart);
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowOrderForm(true);
  };

  return (
    <div>

      
      {location.pathname !== "/login" &&
        location.pathname !== "/register" && (
          <Nav cartItems={cartItems} onCartClick={handleCartClick} />
        )}

    
      {showCart && (
        <CartPopup
          cartItems={cartItems}
          setCartItems={setCartItems}
          onCheckout={handleCheckout}
        />
      )}

     
      {showOrderForm && (
        <OrderForm
          cartItems={cartItems}
          setCartItems={setCartItems}
          onClose={() => setShowOrderForm(false)}
        />
      )}

     
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/menu"
          element={<Ourmenu handleAddToCart={handleAddToCart} />}
        />
        <Route path="/review" element={<ReviewSection />} />

        <Route
          path="/about"
          element={<About />}
        />

       <Route
  path="/vieworder"
  element={
    user?.role === "admin" ? (
      <PrivateRoute>
        <ViewOrders />
      </PrivateRoute>
    ) : (
      <Navigate to="/" />
    )
  }
/>

        <Route
          path="/checkout"
          element={<PrivateRoute><Checkout cartItems={cartItems} /></PrivateRoute>}
        />
<Route
  path="/my-orders"
  element={
    JSON.parse(localStorage.getItem("user"))?.role !== "admin" ? (
      <PrivateRoute>
        <MyOrders />
      </PrivateRoute>
    ) : (
      <Navigate to="/" />
    )
  }
/>

      
      <Route
  path="/admin"
  element={
     user?.role === "admin" ? (
      <AdminRoute />
    ) : (
      <Navigate to="/" />
    )
  }
/>
</Routes>
    </div>
  );
}

export default App;