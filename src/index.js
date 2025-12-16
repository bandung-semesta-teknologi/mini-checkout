const checkout = require("./checkout");

const cart = [
  { name: "Item A", price: 100000, qty: 2 },
  { name: "Item B", price: 50000, qty: 1 },
];

const discount = 0.1; // 10%

const result = checkout(cart, discount);
console.log("RESULT:", result);
