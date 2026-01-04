import { create } from "zustand";

const STORAGE_KEY = "products";

const getInitialProducts = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const useProductStore = create((set,) => ({
  products: getInitialProducts(),

  addProduct: (product) =>
    set((state) => {
      const updated = [...state.products, product];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { products: updated };
    }),

  reduceStock: (id, soldKg) =>
    set((state) => {
      const updated = state.products.map((p) =>
        p.id === id
          ? { ...p, stockKg: p.stockKg - soldKg }
          : p
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { products: updated };
    }),
}));
