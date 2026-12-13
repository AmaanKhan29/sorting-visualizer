/*
 * Sorting algorithms written as generators.
 * Each algorithm sorts the array IN PLACE and `yield`s after every step,
 * so the UI can draw the array between steps.
 *
 * Step format: { type: "compare" | "swap" | "write" | "sorted", idx: [indexes] }
 *   compare = two bars being compared, swap = two bars exchanged,
 *   write   = one bar overwritten with a new value (used by merge sort),
 *   sorted  = bar(s) now in their final position
 */

function swap(a, i, j) {
  [a[i], a[j]] = [a[j], a[i]];
}

function* bubbleSort(a) {
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      yield { type: "compare", idx: [j, j + 1] };
      if (a[j] > a[j + 1]) {
        swap(a, j, j + 1);
        swapped = true;
        yield { type: "swap", idx: [j, j + 1] };
      }
    }
    yield { type: "sorted", idx: [n - 1 - i] };
    if (!swapped) break; // already sorted, stop early
  }
}

function* selectionSort(a) {
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      yield { type: "compare", idx: [min, j] };
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) {
      swap(a, i, min);
      yield { type: "swap", idx: [i, min] };
    }
    yield { type: "sorted", idx: [i] };
  }
}

function* insertionSort(a) {
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0) {
      yield { type: "compare", idx: [j - 1, j] };
      if (a[j - 1] > a[j]) {
        swap(a, j - 1, j);
        yield { type: "swap", idx: [j - 1, j] };
        j--;
      } else {
        break;
      }
    }
  }
}

/*
 * Quick Sort (Lomuto partition, last element as pivot).
 * Recursive generator: `yield*` passes the steps of the recursive calls upward.
 */
function* quickSort(a, low = 0, high = a.length - 1) {
  if (low > high) return;
  if (low === high) {
    yield { type: "sorted", idx: [low] };
    return;
  }
  const pivot = a[high];
  let i = low; // next position for an element smaller than the pivot
  for (let j = low; j < high; j++) {
    yield { type: "compare", idx: [j, high] };
    if (a[j] < pivot) {
      if (i !== j) {
        swap(a, i, j);
        yield { type: "swap", idx: [i, j] };
      }
      i++;
    }
  }
  if (i !== high) {
    swap(a, i, high);
    yield { type: "swap", idx: [i, high] };
  }
  yield { type: "sorted", idx: [i] }; // the pivot is now in its final place
  yield* quickSort(a, low, i - 1);
  yield* quickSort(a, i + 1, high);
}

/*
 * Merge Sort (top-down, stable).
 * Splits the array into halves, sorts each half, then merges them.
 * Merging writes values back into the array, so it yields "write" steps.
 */
function* mergeSort(a, low = 0, high = a.length - 1) {
  if (low >= high) return;
  const mid = Math.floor((low + high) / 2);
  yield* mergeSort(a, low, mid);
  yield* mergeSort(a, mid + 1, high);

  const left = a.slice(low, mid + 1);
  const right = a.slice(mid + 1, high + 1);
  let i = 0;
  let j = 0;
  let k = low;

  while (i < left.length && j < right.length) {
    yield { type: "compare", idx: [low + i, mid + 1 + j] };
    if (left[i] <= right[j]) {
      a[k] = left[i++];
    } else {
      a[k] = right[j++];
    }
    yield { type: "write", idx: [k] };
    k++;
  }
  while (i < left.length) {
    a[k] = left[i++];
    yield { type: "write", idx: [k] };
    k++;
  }
  while (j < right.length) {
    a[k] = right[j++];
    yield { type: "write", idx: [k] };
    k++;
  }
}

// Lets the tests run in Node without affecting the browser.
if (typeof module !== "undefined") {
  module.exports = { bubbleSort, selectionSort, insertionSort, quickSort, mergeSort };
}
