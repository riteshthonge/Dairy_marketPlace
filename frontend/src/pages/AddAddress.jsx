import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddAddress = () => {
  const { backendUrl, userData, navigate,getAddressOfuser } = useContext(AppContext);

  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [email, setEmail] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user_id = userData?.id;
      if (!user_id) return toast.error("User not logged in");

      const addressData = {
        user_id,
         first_name: fName,
  last_name: lName,
        email,
        street,
        city,
        state,
         Pin_code: pinCode,
        country,
        phone,
      };

      const { data } = await axios.post(`${backendUrl}user/add-address`, addressData);
      if (data.success) {
        getAddressOfuser();
        toast.success("Address saved successfully!");
        navigate("/cart"); 
      } else {
        toast.error(data.message || "Failed to save address.");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <div className="flex mt-24">
      <div className="w-1/2 flex items-center justify-center">
        <form onSubmit={handleSubmit} className="w-2/3 flex flex-col gap-4">
          <h1 className="text-2xl font-medium p-5">
            Add Shipping <span className="text-primary">Address</span>
          </h1>

          <div className="flex gap-2 w-full">
            <input
              value={fName}
              onChange={(e) => setFName(e.target.value)}
              className="border border-gray-400 w-1/2 h-10 pl-4 outline-none"
              type="text"
              placeholder="First name"
            />
            <input
              value={lName}
              onChange={(e) => setLName(e.target.value)}
              className="border border-gray-400 w-1/2 h-10 pl-4 outline-none"
              type="text"
              placeholder="Last Name"
            />
          </div>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-400 w-full h-10 pl-4 outline-none"
            type="email"
            placeholder="Email Address"
          />

          <input
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            className="border border-gray-400 w-full h-10 pl-4 outline-none"
            type="text"
            placeholder="Street"
          />

          <div className="flex gap-2 w-full">
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="border border-gray-400 w-1/2 h-10 pl-4 outline-none"
              type="text"
              placeholder="City"
            />
            <input
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="border border-gray-400 w-1/2 h-10 pl-4 outline-none"
              type="text"
              placeholder="State"
            />
          </div>

          <div className="flex gap-2 w-full">
            <input
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
              className="border border-gray-400 w-1/2 h-10 pl-4 outline-none"
              type="text"
              placeholder="Pin Code"
            />
            <input
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="border border-gray-400 w-1/2 h-10 pl-4 outline-none"
              type="text"
              placeholder="Country"
            />
          </div>

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border border-gray-400 w-full h-10 pl-4 outline-none"
            type="text"
            placeholder="Phone"
          />

          <button
            type="submit"
            className="bg-primary w-full py-2 text-white outline-0"
          >
            Save Address
          </button>
        </form>
      </div>

      <div className="w-1/2 items-center flex justify-center">
        <img src={assets.add_address_iamge} alt="Add Address" />
      </div>
    </div>
  );
};

export default AddAddress;
