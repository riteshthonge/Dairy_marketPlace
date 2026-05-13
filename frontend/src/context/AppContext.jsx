import { createContext } from "react";
import { dummyProducts } from "../assets/assets";
import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const safeJSONParse = (key, defaultValue) => {
    const stored = localStorage.getItem(key);
    if (!stored || stored === "undefined") return defaultValue;
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error(`Error parsing ${key} from localStorage:`, e);
      return defaultValue;
    }
  };

  const [isLoggedIn, setisLoggedIn] = useState(false);
  const [products, setProducts] = useState(dummyProducts);
  const [cartCount, setCartCount] = useState(() => safeJSONParse("cartCount", 0));
  const [cartTotalAmount, setCartTotalAmount] = useState(() => safeJSONParse("cartTotalAmount", 0));
  const [userData, setUserData] = useState(() => safeJSONParse("userData", {}));
  const [cartItems, setCartItems] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showProduct, setShowProduct] = useState([]);
  const [showProductImages, setShowProductImages] = useState([]);
  const backendUrl = "http://localhost:5050/api/";
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [sellerProducts, setSellerProducts] = useState(() => safeJSONParse("sellerProducts", []));
  const [cartProducts, setCartProducts] = useState(() => safeJSONParse("cartProducts", []));
  const [userAddress, setUserAddress] = useState(() => safeJSONParse("userAddress", ""));
  const [sellerProductImages, setSellerProductImages] = useState(() => safeJSONParse("sellerProductImages", []));
  const [allProducts, setAlllProducts] = useState(() => safeJSONParse("allProducts", []));
  const [allProductsImages, setAlllProductsImages] = useState(() => safeJSONParse("allProductsImages", []));
  const [orders, setOrders] = useState(() => safeJSONParse("orders", []));
  const [sellerOrdersList, setSellerOrdersList] = useState(() => safeJSONParse("sellerOrdersList", []));


  const navigate = useNavigate();

  const addToCart = async (itemId) => {
    try {
      const product_id = itemId;
      const user_id = userData.id;
      if (!product_id || !user_id) return toast.error("missing Details !");

      const { data } = await axios.post(backendUrl + "user/add-to-cart", {
        product_id,
        user_id,
      });

      if (data.success) {
        toast.success(data.message);
        getCartCount();
        getAllItemsFromCart();
        getCartTotalAmount();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getCartCount = async () => {
    try {
      const user_id = userData?.id;
      if (!user_id) return toast.error("Missing user details");

      const { data } = await axios.get(`${backendUrl}user/get-cart-count`, {
        headers: { user_id },
      });

      if (data.success) {
        setCartCount(data.data);
        localStorage.setItem("cartCount", JSON.stringify(data.data));
      } else {
        toast.error(data.message || "Failed to get cart count");
      }
    } catch (error) {
      console.error("Error fetching cart count:", error);
      toast.error("Something went wrong while fetching cart count");
    }
  };

  const showCategories = (path) => {
    setSelectedCategory(path);
    navigate("/categoriesDetails");
  };

  const showProductDetails = (itemId) => {
    const selectedItem = allProducts.find((item) => item._id === itemId);
    const selectedItemImages = allProductsImages.find((item) => item._id === itemId);
    setShowProduct(selectedItem);
    setShowProductImages(sellerProductImages);
    navigate("/product");
  };

  const getSellersAllProduct = async (seller_id) => {
    try {
      if (!seller_id) return toast.error("Missing seller ID");

      const { data } = await axios.get(`${backendUrl}seller/get-all-products`, {
        headers: { seller_id },
      });

      if (data.success) {
        setSellerProducts(data.data);
        localStorage.setItem("sellerProducts", JSON.stringify(data.data));
        await getAllSellersproductsImages();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchUserData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}user/get-user-data`, {
        headers: { token },
      });

      if (data.success) {
        localStorage.setItem("userData", JSON.stringify(data.userData));
        setUserData(data.userData);
        setisLoggedIn(true);
        navigateScreen(data.userData);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const navigateScreen = async (user) => {
    if (user?.role === "seller") {
      getSellersAllProduct(user.id);
      navigate("/seller");
    } else {
      navigate("/");
    }
  };

  const removeItemFromCart = async (product_id) => {
    try {
      const user_id = userData.id;
      if (!product_id || !user_id) return toast.error("missing Details ");

      const { data } = await axios.post(backendUrl + "user/remove-from-cart", {
        user_id,
        product_id,
      });

      if (data.success) {
        getCartCount();
        getAllItemsFromCart();
        getCartTotalAmount();
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const subtractFromCart = async (product_id) => {
    try {
      const user_id = userData.id;
      if (!user_id || !product_id) return toast.error("missing Deatils");

      const { data } = await axios.post(backendUrl + "user/subtract-from-cart", {
        user_id,
        product_id,
      });

      if (data.success) {
        getCartCount();
        getAllItemsFromCart();
        getCartTotalAmount();
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getAllProducts = async () => {
    try {
      const { data } = await axios.get(backendUrl + "user/get-all-products");
      if (data.success) {
        localStorage.setItem("allProducts", JSON.stringify(data.data));
        setAlllProducts(data.data);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getAllProductsImages = async () => {
    try {
      const { data } = await axios.get(backendUrl + "user/get-all-products-images");
      if (data.success) {
        localStorage.setItem("allProductsImages", JSON.stringify(data.data));
        setAlllProductsImages(data.data);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getAllItemsFromCart = async () => {
    try {
      const user_id = userData.id;
      if (!user_id) return toast.error("missing Details");

      const { data } = await axios.get(backendUrl + "user/get-all-products-from-cart", {
        headers: { user_id },
      });

      if (data.success) {
        localStorage.setItem("cartProducts", JSON.stringify(data.data));
        setCartProducts(data.data);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getOrders=async()=>{
    try{
      const user_id=userData.id;
const { data } = await axios.get(backendUrl + "user/get-orders", {
        headers: { user_id },
      });

      
      if (data.success) {
        localStorage.setItem("orders", JSON.stringify(data.data));
        setOrders(data.data);
      } else {
        toast.error(data.message);
      }
    }
    catch(error){
 toast.error(error.message);
    }
  }

  const makeLogout = async () => {
    try {
      const { data } = await axios.post(backendUrl + "user/logout");
      if (data.success) {
        setUserData({});
        setToken("");
        localStorage.clear();
        setisLoggedIn(false);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getAllSellersproductsImages = async () => {
    try {
      const seller_id = userData.id;
      const { data } = await axios.get(backendUrl + "seller/get-all-products-images", {
        headers: { seller_id },
      });

      if (data.success) {
        setSellerProductImages(data.data);
        localStorage.setItem("sellerProductImages", JSON.stringify(data.data));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getCartTotalAmount = async () => {
    try {
      const user_id = userData.id;
      if (!user_id) return toast.error("missing Deatils");

      const { data } = await axios.get(backendUrl + "user/get-products-total-value", {
        headers: { user_id },
      });

      if (data.success) {
        setCartTotalAmount(data.data);
        localStorage.setItem("cartTotalAmount", JSON.stringify(data.data));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getAddressOfuser = async () => {
    try {
      const user_id = userData.id;
      if (!user_id) return toast.error("missing deatils for getting the address");

      const { data } = await axios.get(backendUrl + "user/get-user-address", {
        headers: { user_id },
      });

      if (data.success) {
        localStorage.setItem("userAddress", JSON.stringify(data.data));
        setUserAddress(data.data);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getSellerOrderList=async()=>{
    try{
const { data } = await axios.get(backendUrl +"seller/get-order-List" );

 if (data.success) {
        localStorage.setItem("sellerOrdersList", JSON.stringify(data.data));
        setSellerOrdersList(data.data);
      } else {
        toast.error(data.message);
      }
    }
    catch(error){
   toast.error(error.message);
    }
  }

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);

  useEffect(() => {
    if (token) fetchUserData();
  }, [token]);

  useEffect(() => {
    getAllProducts();
    getAllProductsImages();
  }, []);

  useEffect(() => {
    localStorage.setItem("sellerProducts", JSON.stringify(sellerProducts));
  }, [sellerProducts]);

  useEffect(() => {
    localStorage.setItem("userData", JSON.stringify(userData));
    if (userData.role === "seller") {
      getAllProductsImages();
      getAllSellersproductsImages();
      getSellerOrderList();
    }
  }, [userData]);

  useEffect(() => {
    if (userData.role === "user") {
      getAllItemsFromCart();
      getCartCount();
      getCartTotalAmount();
      getAddressOfuser();
      getOrders();
    }
  }, [userData]);

  useEffect(() => {
    localStorage.setItem("allProducts", JSON.stringify(allProducts));
  }, [allProducts]);

  useEffect(() => {
    localStorage.setItem("sellerProductImages", JSON.stringify(sellerProductImages));
  }, [sellerProductImages]);

  useEffect(() => {
    localStorage.setItem("allProductsImages", JSON.stringify(allProductsImages));
  }, [allProductsImages]);

  useEffect(() => {
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
  }, [cartProducts]);

  useEffect(() => {
    localStorage.setItem("userAddress", JSON.stringify(userAddress));
  }, [userAddress]);

   useEffect(() => {
    localStorage.setItem("sellerOrdersList", JSON.stringify(sellerOrdersList));
  }, [sellerOrdersList]);

    useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);
  const value = {
    isLoggedIn,
    products,
    cartCount,
    backendUrl,
    fetchUserData,
    setisLoggedIn,
    selectedCategory,
    removeItemFromCart,
    setSelectedCategory,
    orders,
    setToken,
    navigate,
    makeLogout,
    showCategories,
    addToCart,
    showProductDetails,
    showProduct,
    cartItems,
    userData,
    sellerProducts,
    sellerProductImages,
    getSellersAllProduct,
    allProducts,
    allProductsImages,
    showProductImages,
    cartProducts,
    subtractFromCart,
    userAddress,
    cartTotalAmount,
    getAddressOfuser,
    setCartItems,
    
    sellerOrdersList,
    getSellerOrderList,
    getOrders,
  
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
