import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { NavLink } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { isLoggedIn, cartCount, navigate, userData, makeLogout } =
    useContext(AppContext);

  // Helper function for active link styling
  const navLinkStyle = ({ isActive }) =>
    `relative px-2 py-1 font-medium transition-all duration-300 ${
      isActive
        ? "text-emerald-600 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 after:rounded-full"
        : "text-gray-500 hover:text-emerald-500"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm px-6 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
          <img className="h-10 w-auto" src={assets.logo1} alt="Dairy Logo" />
        </div>

        {/* NAVIGATION LINKS & SEARCH */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {userData?.role === "seller" ? (
              <>
               
              </>
            ) : (
              <>
                <NavLink to="/" className={navLinkStyle}>
                  Home
                </NavLink>
                <NavLink to="/all-products" className={navLinkStyle}>
                  All Products
                </NavLink>
                {isLoggedIn && (
                  <NavLink to="/my-orders" className={navLinkStyle}>
                    My Orders
                  </NavLink>
                )}
                
              </>
            )}
          </div>

          {/* SEARCH BAR */}
          <div className="relative group">
            <input
              className="w-48 lg:w-64 bg-gray-50 border border-gray-200 text-sm outline-none rounded-full px-4 py-2 text-gray-700 transition-all focus:w-56 lg:focus:w-72 focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 placeholder-gray-400"
              type="text"
              placeholder="Search Products..."
            />
          </div>
        </div>

        {/* USER ACTIONS (CART & PROFILE) */}
        <div className="flex items-center gap-6">
          {userData?.role !== "seller" && (
            <div
              onClick={() => navigate("/cart")}
              className="relative cursor-pointer group flex items-center p-2 rounded-full hover:bg-emerald-50 transition-colors"
            >
              <img className="w-6 h-6 transition-transform group-hover:scale-110" src={assets.cart_icon} alt="Cart" />
              {cartCount > 0 && (
                <span className="absolute 0 right-0 h-4 w-4 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </div>
          )}

          {isLoggedIn ? (
            <div className="relative group cursor-pointer">
              {userData && userData.name ? (
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg text-emerald-600 bg-emerald-100 border-2 border-emerald-200 shadow-sm transition-transform group-hover:scale-105">
                  {userData.name[0].toUpperCase()}
                </div>
              ) : (
                <img
                  className="w-10 h-10 rounded-full border-2 border-gray-200 transition-transform group-hover:scale-105"
                  src={assets.profile_icon}
                  alt="Profile"
                />
              )}

              {/* DROPDOWN MENU */}
              <div className="absolute right-0 top-12 w-40 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right group-hover:translate-y-0 translate-y-2">
                <div className="bg-white border border-gray-100 shadow-xl rounded-xl p-2 flex flex-col gap-1 overflow-hidden">
                  <div 
                    onClick={() => navigate("/profile")}
                    className="px-3 py-2 text-sm text-gray-600 font-medium hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                  >
                    Profile
                  </div>
                  {userData?.role !== "seller" && (
                    <div 
                      onClick={() => navigate("/my-orders")}
                      className="px-3 py-2 text-sm text-gray-600 font-medium hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                      My Orders
                    </div>
                  )}
                  <div className="h-px bg-gray-100 my-1"></div>
                  <div
                    onClick={() => makeLogout()}
                    className="px-3 py-2 text-sm text-rose-600 font-medium hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    Logout
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="text-sm font-bold rounded-full px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-md shadow-emerald-200 transition-all transform hover:scale-105 active:scale-95"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;