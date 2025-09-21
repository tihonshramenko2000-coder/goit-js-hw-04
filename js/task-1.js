function isEnoughCapacity(products, containerSize) {
  let total = 0;
  for (const product of Object.values(products)) {
    total += product;
   
  }
  return total <= containerSize
}
console.log(
  isEnoughCapacity({ apples: 2, grapes: 3, carrots: 1 }, 8)
);
console.log(
  isEnoughCapacity({ apples: 4, grapes: 6, lime: 16 }, 12)
);