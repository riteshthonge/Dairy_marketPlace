import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Cart = () => {
  const {
    
    cartCount,
    removeItemFromCart,
    cartProducts,
    allProductsImages,
    allProducts,
    subtractFromCart,
    addToCart,
    userAddress,
    cartTotalAmount,
    navigate,
  } = useContext(AppContext);

  const [totalPrice, setTotalPrice] = useState(0);

  return (
    <div className="flex justify-between bg-gray-50 mt-20">
      <div className="m-5 px-24 py-12 flex w-3/4 flex-col gap-4">
        <div>
          <h1 className="text-2xl font-medium">
            Shopping Cart{" "}
            <span className="text-primary text-sm">{cartCount} items</span>
          </h1>
        </div>
        <div className="flex justify-between font-semibold text-gray-600">
          <p>Product Details</p>
          <p>Subtotal</p>
          <p>Action</p>
        </div>

        {cartProducts.map((item, index) => {
          const product = allProducts.find((p) => p._id === item.product_id);
          const imageEntry = allProductsImages.find(
            (img) => img.product_id === item.product_id
          );
          const imageUrl = imageEntry?.image1
            ? `http://localhost:5050/${imageEntry.image1}`
            : assets.defaultImage;

          const quantity = item.quantity || 1;
          const price = product?.Offer_price || 0;
          const total = quantity * price;

          return (
            <div
              key={item._id || index}
              className="flex justify-between items-center py-4 border-b border-gray-200"
            >
              <div className="flex gap-4 items-center">
                <div className="border border-gray-300">
                  <img
                    src={imageUrl}
                    className="w-32 h-32 object-cover"
                    alt={product?.product_name || "Product"}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-gray-700 font-medium">
                    {product?.product_name}
                  </p>
                  <p className="text-gray-500 text-sm">Weight: -</p>
                  <p className="text-gray-500 text-sm">Qty: {quantity}</p>
                </div>
              </div>
              <div className="text-gray-700 font-semibold">{total} ₹</div>
              <div className="cursor-pointer flex gap-4">
                <img
                  onClick={() => subtractFromCart(item.product_id)}
                  src={assets.ic_minus}
                  alt="Remove"
                  className="w-5 h-5"
                />

                <img
                  onClick={() => removeItemFromCart(item.product_id)}
                  src={assets.remove_icon}
                  alt="Remove"
                  className="w-5 h-5"
                />

                <img
                  onClick={() => addToCart(item.product_id)}
                  src={assets.ic_add}
                  alt="Remove"
                  className="w-5 h-5"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="w-1/4 m-5 flex flex-col border border-gray-300 bg-gray-200 rounded-lg shadow-md p-4">
        <h1 className="text-2xl font-semibold mb-4 text-center">Order Summary</h1>
        
        {
        userAddress == null ?
        <div className="mb-4 flex items-center justify-center">
          <button onClick={()=>navigate("/add-address")} className="bg-primary text-center rounded-lg w-full hover:bg-primary-dark px-4 py-2 text-white">Add Address</button>
        </div>
        :
        <div className="mb-4">
          <h3 className="text-lg font-medium mb-1">Delivery Address</h3>
          <p className="text-sm text-gray-600">
           { userAddress.first_name}   {userAddress.last_name}
            <br />
          {userAddress.street}
            <br />
            {userAddress.city}  {userAddress.state}  {userAddress.country} ,{userAddress.Pin_code}

            <br />
            Phone: {userAddress.phone}
          </p>
        </div>
        }

        <div className="mb-4">
          <h3 className="text-lg font-medium mb-1">Payment Method</h3>
          <select
            className="border border-gray-300 p-2 rounded w-full text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              Select a payment method
            </option>
            <option value="cod">Cash on Delivery (COD)</option>
            
          </select>
        </div>

        <div className="flex flex-col gap-2 text-sm text-gray-700 border-t border-gray-300 pt-3">
          <div className="flex justify-between">
            <p>Price</p>
            <p>{cartTotalAmount} ₹</p>
          </div>
          <div className="flex justify-between">
            <p>Shipping Fee</p>
            <p>Free</p>
          </div>
          <div className="flex justify-between">
            <p>Tax (2%)</p>
            <p>{cartTotalAmount*2/100} ₹</p>
          </div>
          <div className="flex justify-between font-semibold text-lg">
            <p>Total Amount</p>
            <p>{cartTotalAmount + cartTotalAmount*2/100 } ₹</p>
          </div>
        </div>

{
  userAddress == null ? <button >
         
        </button>
        :
        <button  onClick={()=>navigate("/order-confermation")}
 className="mt-5 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
          Place Order
        </button>
}
        
      </div>
    </div>
  );
};

export default Cart;
