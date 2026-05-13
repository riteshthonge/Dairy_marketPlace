import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets';

const CategoriesDetails = () => {
    const{products,selectedCategory,addToCart,showProductDetails,allProducts,allProductsImages}=useContext(AppContext);
    console.log(selectedCategory);
    
  return (
    <div className='gap-3 my-5 mx-12 mt-24 flex flex-wrap'>
       {allProducts
                .filter((item) => item.category === selectedCategory)
                .map((item, index) => 

                  {
                    const productImageEntry = allProductsImages.find(
                          (img) => img.product_id === item._id
                        );
                        const imageUrl = productImageEntry?.image1
                          ? `http://localhost:5050/${productImageEntry.image1}`
                          : assets.defaultImage;
                  return(
                  <div
                    key={index}
                    onClick={()=>showProductDetails(item._id)}
                    className=" border border-1 gap-2 hover:scale-130 rounded-md group py-2 px-3 shadow-md hover:scale-[1.02]"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <img
                      className=" group-hover:scale-110 transition-transform duration-300 h-48 w-48"
                      src={imageUrl}
                      alt=""
                    />
                    <p className="text-xl text-start text-gray-500">
                      {item.category}
                    </p>
                    <p className="text-lg text-start">{item.product_name}</p>
      
                    <p className="flex items-center gap-2 justify-between">
                      <p>
                        <span className="line-through text-gray-400 mr-2">
                          {item.mrp_price}₹
                        </span>
                        <span className="text-green-600 text-lg font-semibold">
                          {item.Offer_price}₹
                        </span>
                      </p>
                      <button   onClick={()=>addToCart(item._id)} className="flex items-center border gap-2 hover:scale-110   border-green-400 bg-green-100 px-2 rounded-md py-1">
                        <img className="h-6 w-6" src={assets.cart_icon} alt="" /> Add
                        to Cart{" "}
                      </button>
                    </p>
                  </div>
                )
})}
    </div>
  )
}

export default CategoriesDetails;
