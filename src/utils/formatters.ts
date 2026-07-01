export function formatFollowers(count: number): string {
  return `${formatCompactNumber(count)} followers`;
}

export function formatCompactNumber(count: number): string {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: count >= 1000000 ? 1 : 0,
  }).format(count);
}

export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}
