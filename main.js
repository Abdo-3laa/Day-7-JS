function showResult(id, message) {
  document.querySelector(`#${id} span`).textContent = message;
}

// 1) let & const
let cart = ["Apple", "Banana"];
cart.push("Orange");
cart = [...cart, { discount: "SUMMER10" }];
const constCart = ["Milk", "Bread"];
constCart.push("Butter");
showResult("cart", JSON.stringify(cart) + " | Const: " + JSON.stringify(constCart));

// 2) Arrow Functions
const calculateTax = price => price + price * 0.15;
showResult("arrow", `100→${calculateTax(100)}, 250→${calculateTax(250)}, 500→${calculateTax(500)}`);

// 3) Template Literals
function studentGrade(name, grade) {
  return `Student ${name} has scored ${grade}% in the final exam.`;
}
showResult("template", studentGrade("Omar", 95));

// 4) Default Parameters
function applyDiscount(price, discount = 0.1) {
  return price - price * discount;
}
showResult("discount", `200→${applyDiscount(200)}, 200@20%→${applyDiscount(200, 0.2)}`);

// 5) Destructuring
const book = { title: "Book", author: "John Doe", price: 200 };
const { title, price } = book;
showResult("destruct", `The book "${title}" costs ${price} EGP.`);

// 6) Spread Operator
const arr1 = ["Math", "English"];
const arr2 = ["Science", "History"];
const subjects = [...arr1, ...arr2, "PE"];
showResult("spread", subjects.join(", "));

// 7) Rest Parameters
function maxNumber(...nums) {
  return Math.max(...nums);
}
showResult("rest", maxNumber(5, 10, 3, 20, 15));

// 8) Enhanced Object Literals
const student = {
  name: "Omar",
  grade: "A",
  introduce() {
    return `Hi, I'm ${this.name} and my grade is ${this.grade}`;
  }
};
showResult("object", student.introduce());

// 9) Classes
class BankAccount {
  constructor(balance = 0) {
    this.balance = balance;
  }
  deposit(amount) { this.balance += amount; return `Deposited ${amount}. New balance: ${this.balance}`; }
  withdraw(amount) { return (amount > this.balance) ? "Insufficient funds!" : `Withdrew ${amount}. New balance: ${this.balance -= amount}`; }
}
const account = new BankAccount(1000);
let logs = [account.deposit(500), account.withdraw(300), account.withdraw(2000)];
showResult("class", logs.join(" | "));

// 10) Promises
function fetchUser() {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id: 1, name: "Ali" }), 1500);
  });
}
fetchUser().then(user => showResult("promise", `User found: ${user.name}`));