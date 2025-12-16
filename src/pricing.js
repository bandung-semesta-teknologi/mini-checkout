const TAX_RATE = 0.11;

function calculateSubtotal(cart) {
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;
  });

  return total;
}

function applyDiscount(total, discount) {
  return total - total * discount;
}

function applyTax(total) {
  return total + total * TAX_RATE;
}

module.exports = {
  calculateSubtotal,
  applyDiscount,
  applyTax,
};
