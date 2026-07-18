function increment() {
  let x = 0;
  return {
    get() {
      console.log(x);
    },
    add() {
      x++;
    },
  };
}

const count = increment();
count.get();
count.add();
count.get();
console.log(count.x); // only get and add can access x variable no count can access
