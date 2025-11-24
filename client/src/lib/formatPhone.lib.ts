export function formatPhone(digits: string = "") {
  const d = digits.replace(/\D/g, "").slice(0);
  const part1 = d.slice(0, 3);
  const part2 = d.slice(3, 6);
  const part3 = d.slice(6);

  if (part3) return `${part1}-${part2}-${part3}`;
  if (part2) return `${part1}-${part2}`;
  if (part1) return part1;
  return "";
}
