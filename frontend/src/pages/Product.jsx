import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Product = () => {
  const {
    showProduct,
    showProductDetails,
    addToCart,
    allProducts,
    showProductImages,
    allProductsImages,
  } = useContext(AppContext);

  const productImagesSet = allProductsImages.filter((pro) => pro.product_id === showProduct?._id);
  const productImages = productImagesSet[0] || {};
  
  const imageUrls = [
    { label: "Image 1", url: productImages.image1 },
    { label: "Image 2", url: productImages.image2 },
    { label: "Image 3", url: productImages.image3 },
    { label: "Image 4", url: productImages.image4 },
  ]
    .filter((img) => img.url)
    .map((img) => ({
      ...img,
      url: `http://localhost:5050/${img.url}`,
    }));

  const [imageIndex, setImageIndex] = useState(0);

  if (!showProduct || !showProduct.product_name) return (
    <div className="min-h-screen flex items-center justify-center text-emerald-600 font-bold text-xl">
      Loading...
    </div>
  );

  return (
    <div className="min-h-screen pb-10 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 p-6 md:p-10">
        
        {/* LEFT SIDE: IMAGES */}
        <div className="flex flex-col gap-4 md:w-1/2">
          <h1 className="font-medium text-lg text-gray-500 mb-2">
            Home / Products / {showProduct.category} /
            <span className="text-emerald-600 font-semibold"> {showProduct.product_name}</span>
          </h1>

          <div className="flex flex-col-reverse sm:flex-row gap-6">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">
              {imageUrls.map((item, index) => (
                <img
                  key={index}
                  onClick={() => setImageIndex(index)}
                  src={item.url}
                  alt={item.label}
                  className={`h-20 w-20 flex-shrink-0 p-2 bg-gray-50 object-contain border-2 cursor-pointer rounded-xl shadow-sm hover:scale-105 transition-all duration-200 ${
                    index === imageIndex ? "border-emerald-500 ring-2 ring-emerald-100 bg-white" : "border-gray-200"
                  }`}
                />
              ))}
            </div>

            {/* Main Featured Image */}
            <div className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm flex items-center justify-center min-h-[300px] sm:min-h-[400px]">
              <img
                src={imageUrls[imageIndex]?.url || assets.defaultImage}
                alt="Selected Product"
                className="w-full h-full max-h-[350px] object-contain drop-shadow-lg transition-all duration-300 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: PRODUCT DETAILS */}
        <div className="flex flex-col gap-6 justify-center md:w-1/2 pt-8 md:pt-12">
          <h1 className="font-bold text-3xl text-gray-800">{showProduct.product_name}</h1>

          <div className="bg-green-50/50 p-4 rounded-xl border border-green-100 inline-block w-fit">
            <p className="line-through text-sm text-gray-400 mr-2 mb-1">
              MRP: ₹{showProduct.mrp_price}
            </p>
            <p className="text-emerald-600 text-3xl font-bold">
              ₹{showProduct.Offer_price}
            </p>
            <p className="text-gray-500 text-sm mt-1 font-medium">Inclusive of all taxes</p>
          </div>

          <div className="gap-2 mt-2">
            <h1 className="text-xl font-bold text-gray-800 mb-2">About Product</h1>
            <p className="text-gray-600 leading-relaxed text-justify">
              {showProduct.description}
            </p>
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={() => {
                if(showProduct._id) {
                  addToCart(showProduct._id);
                } else {
                  console.error("Product ID is missing!");
                }
              }}
              className="px-8 py-3 text-lg font-bold text-emerald-700 bg-emerald-100 border-2 border-emerald-200 rounded-xl hover:bg-emerald-200 transition-colors shadow-sm"
            >
              Add to Cart
            </button>
            <button className="px-10 py-3 text-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl hover:from-emerald-600 hover:to-teal-600 shadow-md shadow-emerald-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: RELATED PRODUCTS */}
      <div className="max-w-7xl mx-auto p-6 md:p-10 mt-10 border-t border-gray-100">
        <h1 className="text-center font-bold text-3xl text-gray-800 mb-10">Related Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {allProducts
            .filter((item) => item.category === showProduct.category && item._id !== showProduct._id)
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
                  <div className="w-full h-48 mb-4 bg-white/50 rounded-xl flex items-center justify-center p-2 overflow-hidden">
                    <img
                      className="group-hover:scale-110 transition-transform duration-500 h-full w-full object-contain drop-shadow-sm"
                      src={imageUrl}
                      alt={item.product_name}
                    />
                  </div>
                  
                  <div className="mt-auto">
                    <p className="text-sm font-bold text-emerald-600 mb-1">{item.category}</p>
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
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(item._id);
                        }}
                        className="flex items-center justify-center h-10 w-10 bg-emerald-50 rounded-full hover:bg-emerald-100 transition-colors"
                        title="Add to Cart"
                      >
                        <img className="h-5 w-5" src={assets.cart_icon} alt="Cart" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default Product;