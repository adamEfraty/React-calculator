export type Operation = (a: number, b: number) => number;
const operation: Operation = (a, b) => a + b;
operation(3, 4);
console.log(typeof operation);
