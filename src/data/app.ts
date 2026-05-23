import type { Operation } from "../models/app";

export const hMap: Record<string, Operation> = {
  "/": (t: number, m: number) => t / m,
  "*": (t: number, m: number) => t * m,
  "-": (t: number, m: number) => t - m,
  "+": (t: number, m: number) => t + m,
  "%": (t: number, m: number) => t % m,
  "sqrt": (t: number) => Math.sqrt(t),
};
export const buttons = [
  ["C", "DEL", "%", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "=", "sqrt"],
];
