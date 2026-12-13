const numberArray = [1, 2, 3, 4, 5];
numberArray.push(6);

const numberArray2: (number | string)[] = [1, 2, 3, 4, 5];
numberArray2.push('7'); // now this is allowed

console.log({ numberArray, numberArray2 });
console.log({ numberArray2 });

export {};
