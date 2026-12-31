export const currencyFormatter = new Intl.NumberFormat("es-US", {
  style: "currency",
  currency: "MXN",
});

export const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  dateStyle: "short",
  timeStyle: "short",
});

export const getShortId = (id: string, length = 8) =>
  id.slice(0, length).toUpperCase();
