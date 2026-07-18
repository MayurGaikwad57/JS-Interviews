// Impelemtn debounce in js
let delay = 1000;
function debounce(fn, delay) {
  //  console.log("Searching")
  let timerId = null;
  return function debFn() {
    if (timerId !== null) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      fn();
    }, delay);
  };
}

function fn() {
  console.log("Searching");
}

const res = debounce(fn, delay);
res();
res();
res();
res();
