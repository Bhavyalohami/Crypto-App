export const currencySymbols = {
  inr: "₹",
  usd: "$",
  eur: "€",
};

export const formatCurrency = (value, currency = "inr") => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "NA";

  return new Intl.NumberFormat(currency === "inr" ? "en-IN" : "en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: Number(value) > 100 ? 0 : 4,
  }).format(value);
};

export const formatCompact = (value) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "NA";

  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatPercent = (value) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "NA";
  return `${Number(value).toFixed(2)}%`;
};

export const stripHtml = (value = "") => value.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
