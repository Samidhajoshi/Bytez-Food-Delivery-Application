import React, { useState, createContext, useEffect } from 'react';
import axios from 'axios';

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const url = "http://localhost:4000";
    const [cartItems, setCartItems] = useState({});
    const [token, setToken] = useState("");
    const [food_list, setFoodList] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    const addToCart = async (itemId) => {
        setCartItems((prev) => {
            if (!prev[itemId]) return { ...prev, [itemId]: 1 };
            return { ...prev, [itemId]: prev[itemId] + 1 };
        });
        if (token) {
            await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
        }
    };

    const removeFromCart = async (itemId) => {
        setCartItems((prev) => {
            if (!prev[itemId]) return prev;
            if (prev[itemId] === 1) {
                const newCart = { ...prev };
                delete newCart[itemId];
                return newCart;
            }
            return { ...prev, [itemId]: prev[itemId] - 1 };
        });
        if (token) {
            await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
        }
    };

    const deleteFromCart = (itemId) => {
        setCartItems((prev) => {
            const newCart = { ...prev };
            delete newCart[itemId];
            return newCart;
        });
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        food_list.forEach((item) => {
            if (cartItems[item._id] > 0) {
                totalAmount += item.price * cartItems[item._id];
            }
        });
        return totalAmount;
    };

    const getDeliveryFee = () => {
        const total = getTotalCartAmount();
        if (total === 0) return 0;
        if (total >= 500) return 0;
        return 50;
    };

    const fetchFoodList = async () => {
        try {
            const response = await axios.get(url + "/api/food/list");
            if (response.data.success) {
                setFoodList(response.data.data);
            }
        } catch (err) {
            console.error("Failed to fetch food list:", err);
        }
    };

    const loadCartData = async (tkn) => {
        try {
            const response = await axios.post(url + "/api/cart/get", {}, { headers: { token: tkn } });
            if (response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (err) {
            console.error("Failed to load cart:", err);
            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                setToken("");
            }
        }
    };

    // auto-logout on any expired/invalid token so the app doesn't hang silently
    useEffect(() => {
        const id = axios.interceptors.response.use(
            (res) => res,
            (error) => {
                if (error.response?.status === 401) {
                    localStorage.removeItem("token");
                    setToken("");
                }
                return Promise.reject(error);
            }
        );
        return () => axios.interceptors.response.eject(id);
    }, []);

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            const savedToken = localStorage.getItem("token");
            if (savedToken) {
                setToken(savedToken);
                await loadCartData(savedToken);
            }
        }
        loadData();
    }, []);

    const contextValue = {
        url,
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        deleteFromCart,
        getTotalCartAmount,
        getDeliveryFee,
        token,
        setToken,
        searchQuery,
        setSearchQuery,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;