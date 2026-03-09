export function getPriceFlashClass(
  prevPrice: string | null,
  newPrice: string,
): string {
  if (prevPrice === null || prevPrice === newPrice) return "";
  const prev = parseFloat(prevPrice);
  const curr = parseFloat(newPrice);
  if (curr > prev) return "flash-green";
  if (curr < prev) return "flash-red";
  return "";
}
