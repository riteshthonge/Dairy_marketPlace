import React, { useContext, useState } from 'react';
import { categories } from '../assets/assets';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const AddProduct = () => {
  const { backendUrl, userData } = useContext(AppContext);

  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  const [product_name, setProduct_name] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [Offer_price, setOffer_price] = useState('');
  const [mrp_price, setMrp_price] = useState('');
  const [stock, setStock] = useState('');
  const [status, setStatus] = useState('Product');

  const handleaddProduct = async (e) => {
   
    e.preventDefault();
   
    try {
      if (
       
        !image1 || !image2 || !image3 || !image4 ||
        !product_name || !description || !category ||
        !Offer_price || !mrp_price || !stock || !status
      ) {
        toast.error('Missing details or user not logged in');
        return;
      }

      const formData = new FormData();
      formData.append('image1', image1);
      formData.append('image2', image2);
      formData.append('image3', image3);
      formData.append('image4', image4);
      formData.append('product_name', product_name);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('Offer_price', Offer_price);
      formData.append('mrp_price', mrp_price);
      formData.append('stock', stock);
      formData.append('status', status);
      formData.append('seller_id',userData.id);

      const { data } = await axios.post(`${backendUrl}seller/add-product`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (data.success) {
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleaddProduct} className="min-h-screen p-6">
      <h6 className='text-center font-semibold text-[22px] text-green-600 p-2 '>Add    Product    Info</h6>
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(34,197,94,0.3)]  space-y-6">
        <div>
          <h1 className="text-lg text-gray-500 font-medium mb-2">Product Images</h1>
          <div className="grid grid-cols-2 gap-4">
            <input  type="file" className="border p-2 rounded text-gray-400" onChange={(e) => setImage1(e.target.files[0])} />
            <input type="file" className="border p-2 rounded text-gray-400" onChange={(e) => setImage2(e.target.files[0])} />
            <input type="file" className="border p-2 rounded text-gray-400" onChange={(e) => setImage3(e.target.files[0])} />
            <input type="file" className="border p-2 rounded text-gray-400" onChange={(e) => setImage4(e.target.files[0])} />
          </div>
        </div>

        <div>
          <h1 className="text-lg text-gray-500 font-medium mb-2">Product Name</h1>
          <input
            type="text"
            className="w-full border text-gray-400 p-2 rounded outline-0 shadow-sm focus:shadow-[0_0_8px_rgba(0,0,0,0.1)] transition"
            value={product_name}
            onChange={(e) => setProduct_name(e.target.value)}
          />
        </div>

        <div>
          <h1 className="text-lg text-gray-500 font-medium mb-2">Product Description</h1>
          <textarea
            className="w-full border text-gray-400 p-2 rounded resize-none outline-0 shadow-sm focus:shadow-[0_0_8px_rgba(0,0,0,0.1)] transition"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <h1 className="text-lg text-gray-500 font-medium mb-2">Category</h1>
          <label htmlFor="category" className="block text-md text-gray-600 mb-1">
            Choose a category:
          </label>
          <select
  id="category"
  className="w-full border text-gray-400 border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-200 shadow-sm focus:shadow-[0_0_8px_rgba(0,0,0,0.1)] transition"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="">Select category</option>
  {categories.map((cat) => (
    <option className="text-gray-400" key={cat.text} value={cat.text}>
      {cat.text}
    </option>
  ))}
</select>

        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h1 className="text-lg text-gray-500 font-medium mb-2">Product Price</h1>
            <input
              type="text"
              className="w-full border p-2 text-gray-400 rounded outline-0 shadow-sm focus:shadow-[0_0_8px_rgba(0,0,0,0.1)] transition"
              value={mrp_price}
              onChange={(e) => setMrp_price(e.target.value)}
            />
          </div>
          <div>
            <h1 className="text-lg text-gray-500 font-medium mb-2">Offer Price</h1>
            <input
              type="text"
              className="w-full border p-2 text-gray-400 rounded outline-0 shadow-sm focus:shadow-[0_0_8px_rgba(0,0,0,0.1)] transition"
              value={Offer_price}
              onChange={(e) => setOffer_price(e.target.value)}
            />
          </div>
          <div>
            <h1 className="text-lg mb-2 text-gray-500 font-medium ">Product Stock</h1>
            <input
              type="text"
              className="w-full border text-gray-400 p-2 rounded outline-0 shadow-sm focus:shadow-[0_0_8px_rgba(0,0,0,0.1)] transition"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
        </div>

        <div>
          <button
            className="bg-primary text-white px-6 py-2 rounded text-[18px] font-semibold hover:bg-primary-dull transition shadow-[0_4px_20px_rgba(34,197,94,0.3)] "
            type="submit"
          >
            Add Product
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddProduct;
