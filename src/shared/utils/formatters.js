export function formatCurrency(value, currency = "CRC") {
  const numericValue = Number(value ?? 0);

  return new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2
  }).format(numericValue);
}

export function formatDateTime(value) {
  if (!value) {
    return "N/D";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("es-CR", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

export function valueOrDefault(value, fallback = "N/D") {
  return value === null || value === undefined || value === "" ? fallback : value;
}
