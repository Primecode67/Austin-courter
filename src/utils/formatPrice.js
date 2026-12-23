function formatPrice(price) {
  return `₦${new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 0,
  }).format(price)}`;
}

export default formatPrice;
