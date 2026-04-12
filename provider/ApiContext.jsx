"use client";

import { createContext, useContext } from "react";
import { apiRequest } from "@/lib/apiConfig";

const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  // 🔹 Get all products (optional)
  const getProducts = () => apiRequest("/home");

  // 🔹 Get single product by slug (BEST)
  const getProductBySlug = (slug) => apiRequest(`/product/${slug}`);

  // 🔹 Shipping charges
  const getShippingCharges = () => apiRequest("/shipping-charges");

  // 🔹 Create order
  const createOrder = (data) =>
    apiRequest("/checkout/order-save", {
      method: "POST",
      body: data,
    });

  return (
    <ApiContext.Provider
      value={{
        getProducts,
        getProductBySlug,
        getShippingCharges,
        createOrder,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};

export const useApi = () => useContext(ApiContext);
