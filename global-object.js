const interval = global.setInterval(() => {
  console.log("Hello, world!");
}, 1000);

global.setTimeout(() => {
  clearInterval(interval);
}, 3000);

console.log(__dirname);
console.log(__filename);