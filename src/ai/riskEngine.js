export function assessRisk(data) {
  let score = 0;
  const text = JSON.stringify(data).toLowerCase();
  if (text.includes("password")) score += 3;
  if (text.includes("financial")) score += 5;
  if (text.includes("breach")) score += 4;
  if (text.length > 500) score += 1;
  return score >= 7 ? "high" : score >= 4 ? "medium" : "low";
}
