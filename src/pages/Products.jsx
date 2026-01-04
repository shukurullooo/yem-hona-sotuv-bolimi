import { useState } from "react";
import { useProductStore } from "../store/productStore";

export default function Products() {
  const { products, addProduct } = useProductStore();

  const [form, setForm] = useState({
    name: "",
    category: "",
    costPerKg: "",
    priceKg: "",
    price25: "",
    price40: "",
    stockKg: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {
    if (!form.name || !form.stockKg) return;

    addProduct({
      id: Date.now(),
      ...form,
      costPerKg: Number(form.costPerKg),
      priceKg: Number(form.priceKg),
      price25: Number(form.price25),
      price40: Number(form.price40),
      stockKg: Number(form.stockKg),
    });

    setForm({
      name: "",
      category: "",
      costPerKg: "",
      priceKg: "",
      price25: "",
      price40: "",
      stockKg: "",
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Mahsulot qo‘shish</h2>

      <input name="name" placeholder="Nomi" onChange={handleChange} value={form.name} />
      <input name="category" placeholder="Kategoriya" onChange={handleChange} value={form.category} />
      <input name="costPerKg" placeholder="Tannarx (1 kg)" onChange={handleChange} value={form.costPerKg} />
      <input name="priceKg" placeholder="Narx (1 kg)" onChange={handleChange} value={form.priceKg} />
      <input name="price25" placeholder="Narx (25 kg qop)" onChange={handleChange} value={form.price25} />
      <input name="price40" placeholder="Narx (40 kg qop)" onChange={handleChange} value={form.price40} />
      <input name="stockKg" placeholder="Jami qoldiq (kg)" onChange={handleChange} value={form.stockKg} />

      <button onClick={submit}>Saqlash</button>

      <hr />

      <h3>Ombor</h3>
      {products.map((p) => (
        <div key={p.id}>
          <b>{p.name}</b> — {p.stockKg} kg
        </div>
      ))}
    </div>
  );
}
