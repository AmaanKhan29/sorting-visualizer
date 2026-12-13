# Sorting Algorithm Visualizer

An interactive web app that shows how **Bubble Sort**, **Selection Sort**, **Insertion Sort**, **Quick Sort** and **Merge Sort** rearrange numbers, one step at a time.

**Live demo:** https://amaankhan29.github.io/sorting-visualizer/

## Features

- Animated bars with colour coding: unsorted, comparing, swapped or written, sorted
- Choose between 5 sorting algorithms: 3 simple O(n²) sorts and 2 efficient O(n log n) sorts
- Adjustable array size (5 to 60) and animation speed
- **New Array** button generates fresh random values at any time
- **Shuffle** button reorders the same blocks randomly, so you can run another sort on the same values
- Live counters for comparisons, swaps and array writes
- Switching algorithm reuses the same array, so you can compare algorithms fairly
- Start and Stop controls
- Shows the time and space complexity of the selected algorithm
- Responsive layout that works on phones and computers
- Works with no installation, frameworks or libraries

## Tech Stack

HTML, CSS and JavaScript (vanilla). Hosted on GitHub Pages.

## How to Run

Download or clone the project and open `index.html` in any browser.

```bash
git clone https://github.com/AmaanKhan29/sorting-visualizer.git
cd sorting-visualizer
# then double-click index.html
```

## Run the Tests

The sorting logic is separate from the interface, so it can be tested with Node.js:

```bash
node test.js
```

The tests check all five algorithms against JavaScript's built-in sort on over 200 arrays, including empty, single-element, reversed and duplicate cases.

## How It Works

Each algorithm is a JavaScript **generator function** (`function*`). It sorts the array in place and `yield`s a small object after every comparison, swap or write, for example `{ type: "swap", idx: [3, 4] }`. Quick Sort and Merge Sort are recursive, and use `yield*` to pass the steps of their recursive calls upward. Merge Sort overwrites values instead of swapping them, so it reports "writes". The interface (`script.js`) loops over these steps, redraws the bars and waits a short time between steps. This keeps the algorithms free of any drawing code and makes it easy to add new ones.

## Project Structure

```
sorting-visualizer/
├── index.html       # page layout and controls
├── style.css        # styling and colours
├── algorithms.js    # sorting algorithms (generators)
├── script.js        # drawing, animation and user controls
├── test.js          # Node.js tests for the algorithms
└── README.md
```

## Complexity

| Algorithm | Best | Average | Worst | Space |
|-----------|------|---------|-------|-------|
| Bubble Sort (with early exit) | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Quick Sort (last-element pivot) | O(n log n) | O(n log n) | O(n²) | O(log n) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |

## Concepts Demonstrated

- Sorting algorithms and Big-O complexity, including divide and conquer (Quick Sort, Merge Sort)
- Recursion
- Arrays and in-place swapping
- JavaScript generators and `async`/`await`
- DOM manipulation and event handling
- Separating logic from presentation
- Responsive CSS with Flexbox

## Future Improvements

- Heap Sort
- Choosing the Quick Sort pivot (random or median-of-three)
- Pause and step-by-step mode
- Sound effects
- Custom input array

## Author

Amaan Khan, B.Sc. Computer Science, Royal College, Mira Road
