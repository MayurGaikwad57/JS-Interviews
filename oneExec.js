// function executeOnce() {
//   console.log("hellp");
// }

// function onlyOnce(executeOnce) {
//   let firstTime = false;
//   return function fn() {
//     if (!firstTime) {
//       firstTime = true;
//       executeOnce();
//     }
//   };
// }

// const call = onlyOnce(executeOnce);
// call();
// call();
// call();

function addOnce(a, b) {
  console.log("Running");
  return a + b;
}

function onlyOnce(addOnce) {
  let firstTime = false;
  let result;

  return function fn(a, b) {
    if (!firstTime) {
      firstTime = true;
      result = addOnce(a, b);
    }
    return result;
  };
}

const res = onlyOnce(addOnce);
console.log(res(5, 5));
res(6, 6);
res(12, 12);
