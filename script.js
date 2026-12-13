/* UI logic: draws the bars and plays the steps produced by algorithms.js */

const ALGORITHMS = {
  bubble: {
    name: "Bubble Sort",
    run: bubbleSort,
    best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    note: "Repeatedly compares neighbouring elements and swaps them if they are in the wrong order. The largest value 'bubbles' to the end on every pass.",
  },
  selection: {
    name: "Selection Sort",
    run: selectionSort,
    best: "O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    note: "Finds the smallest element in the unsorted part and places it at the front. Makes very few swaps, but always does many comparisons.",
  },
  insertion: {
    name: "Insertion Sort",
    run: insertionSort,
    best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    note: "Takes one element at a time and inserts it into its correct position among the elements before it, like sorting playing cards in your hand.",
  },
  quick: {
    name: "Quick Sort",
    run: quickSort,
    best: "O(n log n)", average: "O(n log n)", worst: "O(n²)", space: "O(log n)",
    note: "Picks the last element as a pivot and moves smaller elements to its left and larger ones to its right. The pivot is then in its final place, and the two sides are sorted the same way. Already-sorted data is its worst case with this pivot choice.",
  },
  merge: {
    name: "Merge Sort",
    run: mergeSort,
    best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)",
    note: "Splits the array into halves, sorts each half and merges them back together. Merging copies values back into the array, so you see 'writes' instead of swaps. Always O(n log n), but needs extra memory.",
  },
};

const barsEl = document.getElementById("bars");
const algoSelect = document.getElementById("algorithm");
const sizeInput = document.getElementById("size");
const speedInput = document.getElementById("speed");
const sizeLabel = document.getElementById("size-value");
const newBtn = document.getElementById("new-array");
const shuffleBtn = document.getElementById("shuffle");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const statusEl = document.getElementById("status");
const comparisonsEl = document.getElementById("comparisons");
const swapsEl = document.getElementById("swaps");
const writesEl = document.getElementById("writes");
const infoEl = document.getElementById("info");

let arr = [];
let original = [];
let running = false;
let finished = false;
let stopRequested = false;
let comparisons = 0;
let swaps = 0;
let writes = 0;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const currentDelay = () => Math.max(2, 600 - Number(speedInput.value) * 6);

function render(active = [], type = "", sorted = new Set()) {
  const showNumbers = arr.length <= 20;
  barsEl.innerHTML = "";
  arr.forEach((value, i) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    if (sorted.has(i)) bar.classList.add("sorted");
    if (active.includes(i) && type) bar.classList.add(type === "write" ? "swap" : type);
    bar.style.height = value + "%";
    if (showNumbers) bar.textContent = value;
    barsEl.appendChild(bar);
  });
}

function updateStats() {
  comparisonsEl.textContent = comparisons;
  swapsEl.textContent = swaps;
  writesEl.textContent = writes;
}

function updateInfo() {
  const a = ALGORITHMS[algoSelect.value];
  infoEl.innerHTML = `
    <h2>${a.name}</h2>
    <p>${a.note}</p>
    <table>
      <tr><th>Best case</th><th>Average</th><th>Worst case</th><th>Space</th></tr>
      <tr><td>${a.best}</td><td>${a.average}</td><td>${a.worst}</td><td>${a.space}</td></tr>
    </table>`;
}

function resetStats() {
  comparisons = 0;
  swaps = 0;
  writes = 0;
  updateStats();
}

function generateArray() {
  const n = Number(sizeInput.value);
  arr = Array.from({ length: n }, () => Math.floor(Math.random() * 90) + 10);
  original = [...arr];
  finished = false;
  resetStats();
  statusEl.textContent = "Ready. Press Start to sort.";
  render();
}

// Reorders the SAME blocks randomly (Fisher-Yates shuffle). New Array makes new values instead.
function shuffleArray() {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  original = [...arr];
  finished = false;
  resetStats();
  statusEl.textContent = "Blocks shuffled. Press Start to sort.";
  render();
}

function setRunning(isRunning) {
  running = isRunning;
  startBtn.disabled = isRunning;
  newBtn.disabled = isRunning;
  shuffleBtn.disabled = isRunning;
  sizeInput.disabled = isRunning;
  algoSelect.disabled = isRunning;
  stopBtn.disabled = !isRunning;
}

async function startSorting() {
  if (running) return;
  if (finished) {            // run again from the same starting array
    arr = [...original];
    finished = false;
  }
  stopRequested = false;
  setRunning(true);
  resetStats();
  statusEl.textContent = "Sorting...";

  const sorted = new Set();
  for (const step of ALGORITHMS[algoSelect.value].run(arr)) {
    if (stopRequested) break;
    if (step.type === "compare") comparisons++;
    if (step.type === "swap") swaps++;
    if (step.type === "write") writes++;
    if (step.type === "sorted") step.idx.forEach((i) => sorted.add(i));
    updateStats();
    render(step.idx, step.type, sorted);
    await sleep(currentDelay());
  }

  if (stopRequested) {
    render();
    statusEl.textContent = "Stopped. Press Start to continue sorting this array.";
  } else {
    render([], "", new Set(arr.keys()));
    statusEl.textContent = `Sorted! ${comparisons} comparisons, ${swaps} swaps, ${writes} writes.`;
    finished = true;
  }
  setRunning(false);
}

newBtn.addEventListener("click", generateArray);
shuffleBtn.addEventListener("click", shuffleArray);
startBtn.addEventListener("click", startSorting);
stopBtn.addEventListener("click", () => { stopRequested = true; });
sizeInput.addEventListener("input", () => {
  sizeLabel.textContent = sizeInput.value;
  generateArray();
});
algoSelect.addEventListener("change", () => {
  // Same starting array, so you can compare algorithms fairly.
  arr = [...original];
  finished = false;
  resetStats();
  statusEl.textContent = "Ready. Press Start to sort.";
  updateInfo();
  render();
});

updateInfo();
generateArray();
