import React, { createContext, useState, useEffect } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem("orders");
        return saved ? JSON.parse(saved) : [];
    });

    // сохраняем в localStorage при каждом изменении
    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders));
    }, [orders]);

    const addOrder = (newOrder) => {
        setOrders((prev) => [...prev, newOrder]);
    };

    const clearOrders = () => {
        setOrders([]);
        localStorage.removeItem("orders");
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder, clearOrders }}>
            {children}
        </OrderContext.Provider>
    );
};
