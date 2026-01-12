// Задание 1

const sumEvenNumbers = (numbers: number[]): number => {
  return numbers
    .filter((num) => num % 2 === 0)
    .reduce((sum, num) => sum + num, 0);
};

console.log(sumEvenNumbers([1, 2, 3, 4, 6])); // 12

// Задание 2

interface StringToBooleanFunction {
  (value: string): boolean;
}

const isEmptyString: StringToBooleanFunction = (str) => {
  return str.length === 0;
};

console.log(isEmptyString("")); // true
console.log(isEmptyString("Hello")); // false

// Задание 3

type CompareStrings = (a: string, b: string) => boolean;

const areStringsEqual: CompareStrings = (str1, str2) => {
  return str1 === str2;
};

console.log(areStringsEqual("test", "test")); // true
console.log(areStringsEqual("a", "b")); // false

// Задание 4

function getLastElement<T>(array: T[]): T | undefined {
  return array[array.length - 1];
}

console.log(getLastElement([1, 2, 3])); // 3
console.log(getLastElement(["a", "b", "c"])); // c

// Задание 5

function makeTriple<T>(a: T, b: T, c: T): T[] {
  return [a, b, c];
}

console.log(makeTriple(1, 2, 3)); // [1, 2, 3]
console.log(makeTriple("a", "b", "c")); // ["a", "b", "c"]
