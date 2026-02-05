
let products = [
  { name: "Cake",  price: 50 },
  { name: "Bread", price: 100 },
  { name: "Apple", price: 200 },
  { name: "Milk",  price: 80 }
];

// Most expensive product
let expensive = products.reduce((max, p) =>
  p.price > max.price ? p : max
);

console.log("Most Expensive:", expensive.name);

// Total price
let total = products.reduce((sum, p) => sum + p.price, 0);
console.log("Total Price:", total);











