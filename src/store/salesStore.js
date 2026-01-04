import { create } from "zustand";

const STORAGE_KEY = "sales";

const getInitialSales = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const useSalesStore = create((set) => ({
  sales: getInitialSales(),

  addSale: (sale) =>
    set((state) => {
      const updated = [...state.sales, sale];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { sales: updated };
    }),
}));
