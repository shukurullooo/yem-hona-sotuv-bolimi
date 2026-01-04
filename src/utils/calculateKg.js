export function toKg(type, amount) {
  if (type === "kg") return amount;
  if (type === "25") return amount * 25;
  if (type === "40") return amount * 40;
  return 0;
}
