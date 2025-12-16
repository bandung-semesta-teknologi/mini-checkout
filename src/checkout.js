const { calculateSubtotal, applyDiscount, applyTax } = require("./pricing");

module.exports = function checkout(cart, discount) {
  let subtotal = calculateSubtotal(cart);

  if (discount) {
    subtotal = applyDiscount(subtotal, discount);
  }

  const total = applyTax(subtotal);

  return {
    subtotal,
    total,
  };
};
