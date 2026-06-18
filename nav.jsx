import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import toast from "react-hot-toast";

function Nav({ cartItems = [], onCartClick }) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );
 const user = JSON.parse(localStorage.getItem("user") || "null");
  
  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleSignIn = () => navigate("/login");
  const handleSignUp = () => navigate("/register");

 const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user"); 
  setIsLoggedIn(false);

  toast.success("Logout successful");
  navigate("/login");

  window.location.reload(); 
};

  return (
    <div className="relative">
     
      <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md text-black flex items-center justify-between px-4 md:px-10 py-3">

        <h1 className="text-2xl md:text-3xl font-bold text-red-600 italic">
          Foodies
        </h1>

       
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium">

  <Link to="/">Home</Link>
  <Link to="/menu">Menu</Link>
  <Link to="/about">About</Link>
  <Link to="/review" className="hover:text-red-500 transition">
  Reviews
</Link>
  {JSON.parse(localStorage.getItem("user"))?.role !== "admin" && (
  <Link to="/my-orders">My Orders</Link>
)}

  {user?.role === "admin" && (
    <Link to="/vieworder">View Orders</Link>
  )}

 
  <div className="relative cursor-pointer" onClick={onCartClick}>
    <FaShoppingCart size={22} />
    {cartItems.length > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        {cartItems.length}
      </span>
    )}
  </div>

  {!isLoggedIn ? (
    <>
      <button
        onClick={handleSignIn}
        className="bg-red-500 text-white px-3 py-1.5 rounded"
      >
        Sign In
      </button>

      <button
        onClick={handleSignUp}
        className="bg-red-500 text-white px-3 py-1.5 rounded"
      >
        Sign Up
      </button>
    </>
  ) : (
    <button
      onClick={handleLogout}
      className="hover:bg-red-500 bg-red-600 text-white px-3 py-1.5 rounded"
    >
      Logout
    </button>
  )}
</div>

        
        <div className="md:hidden flex items-center space-x-4">

          <div className="relative cursor-pointer" onClick={onCartClick}>
            <FaShoppingCart size={22} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            )}
          </div>

          <div
            className="text-3xl cursor-pointer"
            onClick={() => setShowMenu(!showMenu)}
          >
            <GiHamburgerMenu />
          </div>
        </div>
      </nav>

    
     {showMenu && (
  <div className="md:hidden fixed top-16 left-0 w-full bg-white shadow-lg flex flex-col items-center space-y-4 py-6 z-40">

    <Link to="/" onClick={() => setShowMenu(false)}>
      Home
    </Link>

    <Link to="/menu" onClick={() => setShowMenu(false)}>
      Menu
    </Link>

    <Link to="/about" onClick={() => setShowMenu(false)}>
      About
    </Link>
    <Link to="/review" onClick={() => setShowMenu(false)}>
  Reviews
</Link>

   {JSON.parse(localStorage.getItem("user"))?.role !== "admin" && (
  <Link to="/my-orders" onClick={() => setShowMenu(false)}>
    My Orders
  </Link>
)}
    {user?.role === "admin" && (
      <Link to="/vieworder" onClick={() => setShowMenu(false)}>
        View Orders
      </Link>
    )}

    {!isLoggedIn ? (
      <>
        <button
          onClick={handleSignIn}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Sign In
        </button>

        <button
          onClick={handleSignUp}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Sign Up
        </button>
      </>
    ) : (
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    )}
  </div>
)}
      <div className="h-20"></div>
    </div>
  );
}

export default Nav;