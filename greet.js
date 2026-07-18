function greeting(greet) {
  return function (userName) {
    console.log(greet + userName);
  };
}

const res = greeting("Hello");
const val = greeting("Namastae");
res("MAyur");
val("JIhn");
