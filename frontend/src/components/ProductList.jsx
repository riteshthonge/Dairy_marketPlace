import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const ProductList = () => {
  const {
    sellerProducts,
    sellerProductImages,
    backendUrl,
    userData,
    getSellersAllProduct,
  } = useContext(AppContext);

  const [editingProductId, setEditingProductId] = useState(null);
  const [editedPrices, setEditedPrices] = useState({
    mrp: "",
    offer: "",
    stock: "",
  });

  const handleInputChange = (field, value) => {
    setEditedPrices((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    const { mrp, offer, stock } = editedPrices;
    const product_id = editingProductId;
    const seller_id = userData.id;

    if (!mrp || !offer || !stock || !product_id || !seller_id) {
      return toast.error("Missing details");
    }

    try {
      const { data } = await axios.post(`${backendUrl}seller/update-price`, {
        newMrpPrice: mrp,
        newOfferPrice: offer,
        newStock: stock,
        product_id,
        seller_id,
      });

      if (data.success) {
        toast.success(data.message);
        await getSellersAllProduct();
        setEditingProductId(null);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="m-12 border border-gray-300 p-6 rounded-lg shadow-md bg-white">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">All Products</h1>

      <div className="grid grid-cols-7 gap-4 p-3 font-medium text-gray-700 border-b border-gray-300">
        <div className="col-span-2">Product</div>
        <div>Category</div>
        <div>MRP Price</div>
        <div>Selling Price</div>
        <div>Stock</div>
        <div className="text-center">Update</div>
      </div>

      {sellerProducts.map((item, index) => {
        const image = sellerProductImages[index]?.image1;
        const imageUrl = image
          ? `http://localhost:5050/${image}`
          : assets.defaultImage;

        const isEditing = editingProductId === item._id;

        return (
          <div
            key={item._id}
            className="grid grid-cols-7 gap-4 p-4 items-center border-b border-gray-200 hover:bg-green-50"
          >
            <div className="col-span-2 flex items-center gap-4">
              <img
                src={imageUrl}
                alt={item.product_name}
                className="w-20 h-20 object-cover rounded border border-gray-300"
              />
              <span className="text-gray-600">{item.product_name}</span>
            </div>

            <div className="text-gray-600">{item.category}</div>

            {isEditing ? (
              <input
                type="number"
                value={editedPrices.mrp}
                onChange={(e) => handleInputChange("mrp", e.target.value)}
                className="border p-1 rounded"
              />
            ) : (
              <div className="text-gray-600">₹{item.mrp_price}</div>
            )}

            {isEditing ? (
              <input
                type="number"
                value={editedPrices.offer}
                onChange={(e) => handleInputChange("offer", e.target.value)}
                className="border p-1 rounded"
              />
            ) : (
              <div className="text-gray-600">₹{item.Offer_price}</div>
            )}

            {isEditing ? (
              <input
                type="number"
                value={editedPrices.stock}
                onChange={(e) => handleInputChange("stock", e.target.value)}
                className="border p-1 rounded"
              />
            ) : (
              <div className="text-gray-600">{item.stock}</div>
            )}

            <div className="text-center space-x-2">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-1 rounded"
                  >
                    Save
                  </button>
                 
                </>
              ) : (
                <button
                  onClick={() => {
                    setEditingProductId(item._id);
                    setEditedPrices({
                      mrp: item.mrp_price,
                      offer: item.Offer_price,
                      stock: item.stock,
                    });
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
                >
                  Update
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
