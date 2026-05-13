import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const BestSellerCom = () => {
  const { products, addToCart, showProductDetails, allProducts, allProductsImages } = useContext(AppContext);
  
  console.log(products);

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-10">
      
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">
          Best Sellers
        </h1>
        <div className="h-1 flex-grow bg-gradient-to-r from-emerald-400 to-transparent rounded-full opacity-30"></div>
      </div>
      
      {/* GRID CONTAINER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allProducts
          .filter((item) => item.status === "Product")
          .slice(0, 4) // <--- ADDED THIS LINE TO LIMIT TO 4 PRODUCTS
          .map((item, index) => {
            
            // FIXED IMAGE LOGIC: Match by product ID instead of relying on the map index
            const productImageEntry = allProductsImages.find(
              (img) => img.product_id === item._id
            );
            const imageUrl = productImageEntry?.image1
              ? `http://localhost:5050/${productImageEntry.image1}`
              : assets.defaultImage;

            return (
              <div
                key={index}
                onClick={() => showProductDetails(item._id)}
                className="bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 rounded-2xl p-4 cursor-pointer transition-all duration-300 flex flex-col group"
                style={{ backgroundColor: item.bgColor || '#ffffff' }}
              >
                {/* PROPER SIZED IMAGE CONTAINER */}
                <div className="w-full h-48 mb-4 bg-white/50 rounded-xl flex items-center justify-center p-2 overflow-hidden">
                  <img
                    className="group-hover:scale-110 transition-transform duration-500 h-full w-full object-contain drop-shadow-sm"
                    src={imageUrl}
                    alt={item.product_name}
                  />
                </div>
                
                {/* PRODUCT DETAILS */}
                <div className="mt-auto flex flex-col gap-1">
                  <p className="text-sm font-bold text-emerald-600">{item.category}</p>
                  <p className="text-lg font-bold text-gray-800 line-clamp-1">{item.product_name}</p>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex flex-col">
                      <span className="line-through text-xs text-gray-400">
                        ₹{item.mrp_price}
                      </span>
                      <span className="text-emerald-600 text-xl font-black">
                        ₹{item.Offer_price}
                      </span>
                    </div>
                    
                    {/* ADD TO CART BUTTON */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation(); // Prevents clicking the button from opening the product details page
                        addToCart(item._id);
                      }} 
                      className="flex items-center gap-2 border border-emerald-200 bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 hover:scale-105 transition-all px-3 py-2 rounded-xl shadow-sm"
                    >
                      <img className="h-5 w-5" src={assets.cart_icon} alt="Cart" />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default BestSellerCom;