import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';

const MyOrders = () => {
  const {
    userData,
    backendUrl,
    orders,
    setOrders,
    allProducts,
    allProductsImages,
  } = useContext(AppContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${backendUrl}user/orders/${userData.id}`);
        if (res.data.success) {
          setOrders(res.data.orders || []);
        } else {
          console.error('Failed to fetch orders:', res.data.message);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };

    fetchOrders();
  }, [userData, backendUrl, setOrders]);

  return (
    <div className="px-4 mt-20">
      <div>
        <h1 className="text-2xl font-semibold">My Orders</h1>
        <div className="w-24 h-0.5 bg-primary mt-1 mb-6"></div>
      </div>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order, index) => (
            <div
              key={order._id || index}
              className="border p-4 rounded-md shadow-md"
            >
              <p className="text-sm text-gray-500 mb-2">
                <span className="font-medium">Order ID:</span> {order._id}
              </p>

              <div className="space-y-3">
                {order.products.map((item, i) => {
                  const product = allProducts.find((p) => p._id === item.product_id);
                  const image = allProductsImages.find((img) => img.product_id === item.product_id);
                  const imageUrl = image?.image1
                    ? `http://localhost:5050/${image.image1}`
                    : '/default.jpg';

                  return (
                    <div
                      key={i}
                      className="flex gap-4 items-center border p-2 rounded"
                    >
                      <img
                        src={imageUrl}
                        alt={product?.product_name || 'Product'}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div>
                        <h1 className="font-medium">{product?.product_name}</h1>
                        <p className="text-sm text-gray-600">
                          Category: {product?.category}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4">
                <h1 className="text-lg">Payment: Cash On Delivery</h1>
                <p>Status: {order.status || 'Order Placed'}</p>
                <p>Date: {new Date(order.ordered_at).toLocaleDateString()}</p>
                <p className="text-lg font-semibold mt-2">
                  Total: ₹{order.total_amount}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
