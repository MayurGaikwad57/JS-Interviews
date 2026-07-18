// Implement throttling in JS

let delay = 1000;
function throttle(delay, fn) {
  let canThrotlle = true;

  return function throt() {
    if (!canThrotlle) return;
    fn();
    canThrotlle = false;
    setTimeout(() => {
      canThrotlle = true;
    }, delay);
  };
}

function fn() {
  console.log("Hello");
}

const res = throttle(delay, fn);
res();
res();
res();

setTimeout(() => {
  res();
}, delay);
