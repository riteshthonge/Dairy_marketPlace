import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const OrderConfirmation = () => {
  const {
    cartProducts,
    allProductsImages,
    cartTotalAmount,
    userAddress,
    allProducts,
    user,
    setCartProducts,
    backendUrl,
    userData,
    setCartItems,
    getOrders,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const handleConfirmOrder = async () => {
    const orderData = {
      user_id: userData.id,
      products: cartProducts.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
      })),
      total_amount: cartTotalAmount+cartTotalAmount*2/100,
      address: userAddress,
    };

    try {
      const res = await axios.post( backendUrl+"user/place-order", orderData);
      if (res.status === 201) {
        toast.success("Order placed successfully!");
     
await getOrders();
        navigate("/my-orders"); 
       
      }
    } catch (error) {
      console.error("Order placement failed:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center mt-20 px-4">
      <div className="w-full max-w-3xl bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-6 border-b pb-2 text-primary">
          Order Confirmation
        </h2>

        <div className="space-y-4">
          {cartProducts.map((item, index) => {
            const imageEntry = allProductsImages.find(
              (img) => img.product_id === item.product_id
            );
            const imageUrl = imageEntry?.image1
              ? `http://localhost:5050/${imageEntry.image1}`
              : assets.defaultImage;

            const product = allProducts.find((p) => p._id === item.product_id);
            const quantity = item.quantity || 1;
            const price = product?.Offer_price || 0;
            const total = quantity * price;

            return (
              <div
                key={index}
                className="flex items-center gap-4 p-3 border rounded-md shadow-sm"
              >
                <img
                  className="h-16 w-16 object-cover rounded"
                  src={imageUrl}
                  alt={product?.product_name}
                />
                <div className="flex-1">
                  <p className="text-gray-700 font-medium">{product?.product_name}</p>
                  <p className="text-sm text-gray-500">Quantity: {quantity}</p>
                  <p className="text-sm font-semibold text-green-600">₹{total}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-right">
          <p className="text-xl font-semibold">Total Amount: ₹{cartTotalAmount}</p>
        </div>

        <div className="mt-8 border-t pt-4">
          <h3 className="text-lg font-medium mb-2">Delivery Address</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            {userAddress.first_name} {userAddress.last_name}
            <br />
            {userAddress.street}, {userAddress.city}, {userAddress.state},{" "}
            {userAddress.country} - {userAddress.Pin_code}
            <br />
            Phone: {userAddress.phone}
          </p>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={handleConfirmOrder}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition duration-200"
          >
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
