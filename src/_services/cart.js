import { API } from "../_api";

export const getCart = async () => {
    const response = await API.get("/cart", {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
    });
    return response.data;
};

// POST /cart - store (add item)
export const addToCart = async (bookId, quantity) => {
    const response = await API.post("/cart", { book_id: bookId, quantity }, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
    });
    return response.data;
};

// GET /cart/{id} - show (get single item)
export const getCartItem = async (itemId) => {
    const response = await API.get(`/cart/${itemId}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
    });
    return response.data;
};

// PUT /cart/{id} - update
export const updateCartItem = async (itemId, quantity) => {
    const response = await API.put(`/cart/${itemId}`, { quantity }, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
    });
    return response.data;
};

// DELETE /cart/{id} - destroy
export const removeCartItem = async (itemId) => {
    const response = await API.delete(`/cart/${itemId}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
    });
    return response.data;
};

// DELETE /cart/clear/all - custom clear cart
export const clearCart = async () => {
    const response = await API.delete("/cart/clear/all", {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
    });
    return response.data;
};

// checkout item
export const checkout = async () => {
    const response = await API.post("/cart/checkout", {}, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
    });
    return response.data;
};