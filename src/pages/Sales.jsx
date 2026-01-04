import { useState } from "react";
import { useProductStore } from "../store/productStore";
import { useSalesStore } from "../store/salesStore";
import { toKg } from "../utils/calculateKg";

export default function Sales() {
  const { products, reduceStock } = useProductStore();
  const { addSale } = useSalesStore();

  const [productId, setProductId] = useState("");
  const [type, setType] = useState("kg");
  const [amount, setAmount] = useState("");

  const product = products.find((p) => p.id === Number(productId));

  const submitSale = () => {
    if (!product || !amount) return;

    const soldKg = toKg(type, Number(amount));

    if (soldKg > product.stockKg) {
      alert("Omborda yetarli mahsulot yo‘q");
      return;
    }

    let totalPrice = 0;
    if (type === "kg") totalPrice = soldKg * product.priceKg;
    if (type === "25") totalPrice = Number(amount) * product.price25;
    if (type === "40") totalPrice = Number(amount) * product.price40;

    const profit =
      (product.priceKg - product.costPerKg) * soldKg;

    addSale({
      id: Date.now(),
      productName: product.name,
      soldKg,
      totalPrice,
      profit,
      date: new Date().toLocaleDateString(),
    });

    reduceStock(product.id, soldKg);

    setAmount("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Sotuv qo‘shish</h2>

      <select onChange={(e) => setProductId(e.target.value)}>
        <option value="">Mahsulot tanlang</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} ({p.stockKg} kg)
          </option>
        ))}
      </select>

      <select onChange={(e) => setType(e.target.value)}>
        <option value="kg">Kg</option>
        <option value="25">25 kg qop</option>
        <option value="40">40 kg qop</option>
      </select>

      <input
        placeholder="Miqdor"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={submitSale}>Sotuvni saqlash</button>
    </div>
  );
}
