// Day 1 — Variables, Console & Type Coercion
console.log("Hello Security!");
console.log(10 + 20);      // 30
console.log("10" + 20);    // "1020"

let a = 10;
a = 15;
console.log(a);            // 15

const b = 20;
// b = 25;                 // TypeError

const user = { name: "Tamanna", role: "learner" };
user.role = "pentester";
console.log(user);

{
  let x = 1;
  var y = 2;
}
console.log(y);            // 2

console.log(typeof null);  // "object"
console.log(typeof []);    // "object"

console.log(5 == "5");     // true
console.log(5 === "5");    // false

function isAdmin(input) {
  return input == 1 ? "Granted" : "Denied";
}
console.log(isAdmin("1"));   // Granted (bypass)
console.log(isAdmin(true));  // Granted (bypass)
