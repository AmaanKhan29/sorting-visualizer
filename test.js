// Run with:  node test.js
const { bubbleSort, selectionSort, insertionSort, quickSort, mergeSort } = require("./algorithms.js");

const algorithms = { bubbleSort, selectionSort, insertionSort, quickSort, mergeSort };
let failed = 0;

function isSorted(a) { return a.every((v, i) => i === 0 || a[i - 1] <= v); }

for (const [name, fn] of Object.entries(algorithms)) {
  const cases = [[], [1], [2, 1], [5, 4, 3, 2, 1], [1, 2, 3, 4, 5], [3, 3, 1, 1, 2]];
  for (let t = 0; t < 200; t++) {
    cases.push(Array.from({ length: 1 + Math.floor(Math.random() * 40) }, () => Math.floor(Math.random() * 100)));
  }
  for (const input of cases) {
    const arr = [...input];
    for (const _ of fn(arr)) { /* run every step */ }
    const expected = [...input].sort((a, b) => a - b);
    if (!isSorted(arr) || JSON.stringify(arr) !== JSON.stringify(expected)) {
      console.log(`FAIL ${name}:`, input, "->", arr);
      failed++;
    }
  }
  console.log(`${name}: ${cases.length} cases checked`);
}

console.log(failed === 0 ? "All tests passed" : `${failed} failures`);
process.exit(failed === 0 ? 0 : 1);
