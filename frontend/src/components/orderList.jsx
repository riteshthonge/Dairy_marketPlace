import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const OrderList = () => {
  const { sellerOrdersList, sellerProducts, backendUrl, getSellerOrderList } =
    useContext(AppContext);
  const [visibleProducts, setVisibleProducts] = useState({});

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  const toggleProductVisibility = (orderId) => {
    setVisibleProducts((prev) => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };

  const handleAccept = async (orderId) => {
    const order_id = orderId;
    if (!order_id) {
      return toast.error("missing Details");
    }
    try {
      const { data } = await axios.post(backendUrl + "seller/accept-order", {
        order_id,
      });
      if (data.success) {
        toast.success(data.message);
        await getSellerOrderList();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleReject = async (orderId) => {
    const order_id = orderId;
    if (!order_id) {
      return toast.error("missing Details");
    }
    try {
      const { data } = await axios.post(backendUrl + "seller/cancle-order", {
        order_id,
      });
      if (data.success) {
        toast.success(data.message);
        await getSellerOrderList();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-primary">Seller Orders</h2>

      {sellerOrdersList?.length === 0 ? (
        <p className="text-gray-600">No orders found.</p>
      ) : (
        <div className="grid gap-6">
          {sellerOrdersList.map((order, index) => (
            <div
              key={order._id || index}
              className="bg-white rounded-xl shadow-md border p-5 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold">Order ID: {order._id}</h3>
                <span className="text-sm text-gray-500">
                  {formatDate(order.ordered_at)}
                </span>
              </div>

              <div className="text-sm text-gray-800 space-y-1 mb-2">
                <p>
                  <strong>Status:</strong>{" "}
                  <span className="text-blue-600 font-medium">
                    {order.status}
                  </span>
                </p>
                <p>
                  <strong>Total Amount:</strong> ₹{order.total_amount}
                </p>
                <p>
                  <strong>Products:</strong> {order.products?.length} item(s)
                </p>
              </div>

              <div className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md mb-2">
                <p className="font-medium mb-1">Shipping Address:</p>
                <p>
                  {order.address?.first_name} {order.address?.last_name}
                </p>
                <p>
                  {order.address?.street}, {order.address?.city}
                </p>
                <p>
                  {order.address?.state}, {order.address?.postal_code}
                </p>
              </div>

              <div className="flex gap-3 mb-3">
                {order.status === "Cancelled" ? (
                  <button
                    onClick={() => toggleProductVisibility(order._id)}
                    className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
                  >
                    {visibleProducts[order._id]
                      ? "Hide Product List"
                      : " Product List"}
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleAccept(order._id)}
                      className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600 transition"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(order._id)}
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => toggleProductVisibility(order._id)}
                      className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
                    >
                      {visibleProducts[order._id]
                        ? "Hide Product List"
                        : " Product List"}
                    </button>
                  </>
                )}
              </div>

              {visibleProducts[order._id] && (
                <div className="bg-gray-100 p-3 rounded-md mt-2">
                  <p className="font-medium mb-2">Products:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-800">
                    {order.products?.map((product, idx) => {
                      const selectedProduct = sellerProducts.find(
                        (item) => item._id === product.product_id
                      );
                      return (
                        <li key={idx}>
                          {selectedProduct.product_name} – Qty:{" "}
                          {product.quantity}, Price: ₹
                          {selectedProduct.Offer_price}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;
