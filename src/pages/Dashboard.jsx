import { useSalesStore } from "../store/salesStore";

export default function Dashboard() {
  const { sales } = useSalesStore();

  const today = new Date().toLocaleDateString();

  const todaySales = sales.filter((s) => s.date === today);

  const todayIncome = todaySales.reduce(
    (sum, s) => sum + s.totalPrice,
    0
  );

  const todayProfit = todaySales.reduce(
    (sum, s) => sum + s.profit,
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>📊 Dashboard</h2>
      <p>Bugungi sotuvlar: {todaySales.length} ta</p>
      <p>Bugungi kirim: {todayIncome} so‘m</p>
      <p>Bugungi foyda: {todayProfit} so‘m</p>
    </div>
  );
}
    