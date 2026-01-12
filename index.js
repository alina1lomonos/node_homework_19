"use strict";
// Задание 1
Object.defineProperty(exports, "__esModule", { value: true });
const sumEvenNumbers = (numbers) => {
  return numbers
    .filter((num) => num % 2 === 0)
    .reduce((sum, num) => sum + num, 0);
};
console.log(sumEvenNumbers([1, 2, 3, 4, 6])); // 12
// Задание 2
const isEmptyString = (str) => {
  return str.length === 0;
};
console.log(isEmptyString("")); // true
console.log(isEmptyString("Hello")); // false
// Задание 3
const areStringsEqual = (str1, str2) => {
  return str1 === str2;
};
console.log(areStringsEqual("test", "test")); // true
console.log(areStringsEqual("a", "b")); // false
// Задание 4
function getLastElement(array) {
  return array[array.length - 1];
}
console.log(getLastElement([1, 2, 3])); // 3
console.log(getLastElement(["a", "b", "c"])); // c
// Задание 5
function makeTriple(a, b, c) {
  return [a, b, c];
}
console.log(makeTriple(1, 2, 3)); // [1, 2, 3]
console.log(makeTriple("a", "b", "c")); // ["a", "b", "c"]
//# sourceMappingURL=index.js.map
