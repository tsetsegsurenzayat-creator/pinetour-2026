/* ========================= EASY ========================= */

// E1. A person can enter the club only if age is 18 or older
//     AND hasID is true. Print "Welcome" or "Denied".
const age1 = 20;
const hasID = true;
// Expected: Welcome
if (age1 >= 18 && hasID === true) {
  console.log("welcome");
} else {
  console.log("Denied");
}

// E2. It is a day off if isWeekend is true OR isHoliday is true.
//     Print "Day off" or "Work day".
const isWeekend = true;
const isHoliday = true;
// Expected: Day off
if (isWeekend === true && isHoliday === true) {
  console.log("Day off");
} else {
  console.log("Work day");
}

// E3. Go to the beach only if temperature is above 30 AND isSunny.
//     Print "Beach" or "Stay home".
const temperature = 33;
const isSunny = true;
// Expected: Beach
if (temperature >= 30 && isSunny === true) {
  console.log("Beach");
} else {
  console.log("Stay home");
}

// E4. Grant admin access if username is "admin" OR username is "root".
//     Print "Admin access" or "Regular user".
const username = "root";
// Expected: Admin access
if (username === "admin" || username === "root") {
  console.log("Admin access");
} else {
  console.log("Regular user");
}

// E5. A number is "good" if it is positive (> 0) AND even (n % 2 === 0).
//     Print "Good" or "Not good".
const number = 8;
// Expected: Good
if (number > 0 && number % 2 === 0) {
  console.log("Good");
} else {
  console.log("Not good");
}

/* ======================== MEDIUM ======================== */
/* Combine && and || together, or chain several conditions. */

// M1. Login succeeds if the username is "elbeg" AND password is "1234".
//     Print "Login OK" or "Wrong credentials".
const user = "elbeg";
const password = "1234";
// Expected: Login OK
if (user === "elbeg" && password === "1234") {
  console.log("login OK");
} else {
  console.log("Wrong credentials");
}

// M2. A customer gets a discount if they are a member (isMember)
//     OR they spent more than 100000.
//     Print "Discount" or "Full price".
const isMember = false;
const totalSpent = 120000;
// Expected: Discount
if (isMember === false || totalSpent === 100000) {
  console.log("discount");
} else {
  console.log("full price");
}

// M3. Entry is free if age is under 5 OR over 65. Otherwise paid.
//     Print "Free" or "Paid".
const age3 = 70;
// Expected: Free
if (age3 <= 5 || age3 >= 65) {
  console.log("free");
} else {
  console.log("paid");
}

// M4. A person may drive only if ALL are true:
//     age is 18+, hasLicense is true, AND isSober is true.
//     Print "Can drive" or "Cannot drive".
const age4 = 25;
const hasLicense = true;
const isSober = false;
// Expected: Cannot drive
if (age4 >= 18 && hasLicense === true && isSober === true) {
  console.log("Can drive");
} else {
  console.log("cannot drive");
}

// M5. Bring an umbrella if it isRaining,
//     OR if it isCloudy AND humidity is above 80.
//     Print "Umbrella" or "No umbrella".
const isRaining = false;
const isCloudy = true;
const humidity = 85;
// Expected: Umbrella
if (isRaining === true || (isCloudy === true && humidity > 80)) {
  console.log("umbrella");
} else {
  console.log("no umbrella");
}

/* ========================= HARD ========================= */
/* Operator precedence, ranges, and multi-part logic.
   Tip: when mixing && and ||, use parentheses to be explicit. */

// H1. Leap year. A year is a leap year if:
//     it is divisible by 4 AND not by 100,
//     OR it is divisible by 400.
//     Print "Leap year" or "Not a leap year".
//     After it works, mentally test: 1900 (no), 2000 (yes), 2023 (no).
const year = 2023;
// Expected: Leap year
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log("leap year");
} else {
  console.log("not a leap year");
}

// H2. A grade is "valid B" if score is at least 80 AND below 90.
//     Print "Grade B" or "Not B".
const score = 84;
// Expected: Grade B
if (score >= 80 && score <= 90) {
  console.log("grade b");
} else {
  console.log("not b");
}

// H3. Access the control panel only if the user isLoggedIn
//     AND (role is "admin" OR role is "moderator").
//     Print "Access granted" or "Access denied".
const isLoggedIn = true;
const role = "moderator";
// Expected: Access granted
if ((isLoggedIn === true && role === "admin") || role === "moderator") {
  console.log("access granted");
} else {
  console.log("access denied");
}

// H4. Three side lengths form a valid triangle only if EVERY pair
//     of sides sums to more than the third side:
//     a+b > c AND b+c > a AND a+c > b.
//     Print "Valid triangle" or "Invalid triangle".
const a = 3;
const b = 4;
const c = 5;
// Expected: Valid triangle
if (a + b > c && b + c > a && a + c > b) {
  console.log("valid triangle");
} else {
  console.log("invalid triangle");
}

// H5. A password is "strong" if its length is at least 8
//     AND it contains a number OR a symbol.
//     (hasNumber and hasSymbol are given as booleans.)
//     Print "Strong" or "Weak".
const pwLength = 10;
const hasNumber = false;
const hasSymbol = true;
// Expected: Strong
if ((pwLength > 8 && hasNumber === true) || hasSymbol === true) {
  console.log("strong");
} else {
  console.log("weak");
}

// 1. Print every element of the array, each on its own line.
const fruits = ["apple", "banana", "cherry"];
// Expected:
//   apple
//   banana
//   cherry
for (let i = 0; i < 3; i++) {
  console.log(fruits[i]);
}

// 2. Add up all the numbers and print the total.
let sum = 0;
const nums = [4, 8, 15, 16, 23, 42];
// Expected: 108
for (let i = 0; i < 6; i++) {
  console.log(sum + nums[i]);
  sum = sum + nums[i];
}
console.log(sum);

// 3. Count how many numbers in the array are even, and print the count.
const values = [3, 6, 9, 12, 15, 18];
let num = 0;
// Expected: 3
for (let i = 0; i < 6; i++) {
  if (values[i] % 2 === 0) {
    console.log(values[i]);
    num = num + 1;
  }
}
console.log(num);

// 4. Find and print the largest number in the array.
const scoress = [42, 17, 99, 23, 56];
let max = scores[0];
// Expected: 99
for (let i = 0; i < 5; i++) {
  if (max < scores[i]) {
    console.log(scores[i]);
    max = scores[i];
  }
}
console.log(max);

// 5. Find the smallest number AND the index where it sits.
//    Print:  smallest <value> at index <i>
const temps = [12, 5, 8, 3, 20];
let min = temps[0];
// Expected: smallest 3 at index 3
// your code here
for (let i = 0; i < 5; i++) {
  if (min > temps[i]) {
    min = temps[i];
  }
}
console.log(min);

// 6. Build a NEW array where every number is doubled, then print it.
const base = [1, 2, 3, 4];
// Expected: [ 2, 4, 6, 8 ]
// your code here
let double = [];
// Expected: 3
for (let i = 0; i < 4; i++) {
  double.push(base[i] * 2);
}
console.log(double);

// 7. Count how many times the target value appears in the array.
const items = [1, 2, 2, 3, 2, 4];
const target = 2;
let item = 0;
// Expected: 3
// your code here
for (i = 0; i < 6; i++) {
  if (target === items[i]) {
    console.log(items[i]);
    item = item + 1;
  }
}
console.log(item);

// 8. Calculate and print the average of the numbers.
const data = [10, 20, 30, 40];
let datas = 0;
// Expected: 25
// your code here
for (i = 0; i < 4; i++) {
  datas = datas + data[i];
}
let average = datas / 4;
console.log(average);
// 9. Build a NEW array containing only the numbers greater than 10,
//    then print it.
const list = [5, 12, 8, 20, 3, 15];
// Expected: [ 12, 20, 15 ]
// your code here
for (let i = 0; i < 6; i++) {
  if (list[i] > 10) {
    console.log(list[i]);
  }
}

// 10. Reverse the array into a NEW array WITHOUT using .reverse().
//     Then print the new array.
const letters = ["a", "b", "c", "d"];
// Expected: [ 'd', 'c', 'b', 'a' ]
// your code here
for (let i = 3; i >= 0; i--) {
  console.log(letters[i]);
}

// 1. Print each character of the word on its own line.
const word = "code";

// Expected:
//   c
//   o
//   d
//   e
// your code here
for (i = 0; i < 4; i++) {
  console.log(word[i]);
}

// 2. Count the characters using a loop (increment a counter).
//    Do NOT just print .length — count them one by one.
const text = "javascript";
let texts = 0;
// Expected: 10
// your code here
for (i = 0; i < text.length; i++) {
  texts++;
}
console.log(texts);

// 3. Count how many vowels (a, e, i, o, u) are in the string.
const phrase = "education";
let vowels = 0;
// Expected: 5
// your code here
for (i = 0; i < phrase.length; i++) {
  if (
    phrase[i] === "a" ||
    phrase[i] === "e" ||
    phrase[i] === "i" ||
    phrase[i] === "o" ||
    phrase[i] === "u"
  ) {
    vowels++;
  }
}
console.log(vowels);

// 4. Count how many times the letter "a" appears.
const sentence = "banana";
let sentences = 0;
// Expected: 3
// your code here
for (i = 0; i < sentence.length; i++) {
  if (sentence[i] === "a") {
    sentences++;
  }
}
console.log(sentences);

// 5. Reverse the string into a NEW string (don't use a built-in reverse).
//    Build it character by character, then print it.
const name = "elbeg";
// Expected: geble
// your code here
for (i = name.length; i >= 0; i--) {
  console.log(name[i]);
}

// 6. Build a NEW string with all the spaces removed, then print it.
const spaced = "h e l l o";
let s = "";
// Expected: hello
// your code here
for (i = 0; i < spaced.length; i++) {
  if (spaced[i] !== " ") {
    s = s + spaced[i];
  }
}
console.log(s);

// 7. Build a NEW string where every space is replaced with a dash "-".
const title = "learn java script";
let t = "";
// Expected: learn-java-script
// your code here
for (i = 0; i < title.length; i++) {
  if (title[i] === " ") {
    t = t + "-";
  } else {
    t = t + title[i];
  }
}
console.log(t);

// 8. Check if the word is a palindrome (reads the same forwards and
//    backwards). Print true or false.
const candidate = "level";
let candidates = "";
// Expected: true
// your code here
for (i = candidate.length - 1; i >= 0; i--) {
  console.log(candidate[i]);
  candidates = candidates + candidate[i];
}
console.log(candidates === candidate);

// 9. Count how many words are in the sentence.
//    Hint: words are separated by spaces.
const line = "I love javascript a lot";
let l = 0;
// Expected: 5
// your code here
for (i = 0; i < line.length; i++) {
  if (line[i] === " ") {
    l = l + 1;
  }
}
console.log(l + 1);

// 10. Count how many UPPERCASE letters are in the string.
//     Hint: a character ch is uppercase when  ch >= "A" && ch <= "Z"
const mixed = "HelloWorldJS";
let m = 0;
// Expected: 4
// your code here
for (i = 0; i < mixed.length; i++) {
  if (mixed[i] >= "A" && mixed[i] <= "Z") {
    m++;
  }
}
console.log(m);

// 1. Double every number.
const numbers = [1, 2, 3, 4, 5];
// Expected: [2, 4, 6, 8, 10]
// // your code here
const numbersbish = numbers.map((too, index) => {
  return too * 2;
});
console.log(numbersbish);

// 2. Turn each temperature into a string with "°C".
const tempss = [12, 5, 8, 3, 20];
// Expected: ["12°C", "5°C", "8°C", "3°C", "20°C"]
// your code here
const bb = tempss.map((te, index) => {
  return te + "°C";
});
console.log(bb);

// 3. Get the length of each word.
const words = ["cat", "hello", "hi", "banana"];
// Expected: [3, 5, 2, 6]
// your code here
const bbb = words.map((word, index) => {
  return word.length;
});
console.log(bbb);
// 4. Capitalize the first letter of each word.
const names = ["apple", "banana", "cherry"];
// Expected: ["Apple", "Banana", "Cherry"]
// your code here
const bbbb = names.map((alim, index) => {
  return alim[0].toUpperCase;
});
console.log(bbbb);

// 5. Number each task starting from 1:  "<i>. <task>"
//    (hint: map's second parameter is the index)
const tasks = ["wake up", "brush teeth", "code"];
// Expected: ["1. wake up", "2. brush teeth", "3. code"]
// your code here
const cc = tasks.map((hhi, index) => {
  return index + 1 + "." + hhi;
});
console.log(cc);
// 6. Add 10% tax to each price, rounded to a whole number.
const prices = [100, 250, 999, 1500];
// Expected: [110, 275, 1099, 1650]
// your code here
const ccc = prices.map((hho, index) => {
  return hho + hho / 10;
});
console.log(ccc);
// 7. Convert each score to "pass" (>= 60) or "fail".
const scores = [45, 88, 60, 30, 72];
// Expected: ["fail", "pass", "pass", "fail", "pass"]
// your code here
let fail = scores.map((hhu, index) => {
  if (pass >= 60) {
    return "pass";
  } else {
    return "fail";
  }
});
console.log(fail);

var products = [
  { name: "Milk", price: 2500, category: "dairy", inStock: true },
  { name: "Bread", price: 1200, category: "bakery", inStock: true },
  { name: "Cheese", price: 8000, category: "dairy", inStock: false },
  { name: "Apple", price: 500, category: "fruit", inStock: true },
  { name: "Cake", price: 15000, category: "bakery", inStock: false },
  { name: "Banana", price: 800, category: "fruit", inStock: true },
];

// 1. Use .map() to return an array of just the product names.
// const product =products.map((haha, index) => {
//    return haha.name
// })
// console.log (product)

// 2. Use .map() to return an array of just the prices.
// const product2= products.map((hehe, index) => {
//     return hehe.price
// })
// console.log(product2)

// // 3. Use .map() to return an array of names in UPPERCASE.
// const product3= products.map((hihi, index) => {
//     return hihi.name.toUpperCase();
// })
// console.log(product3)

// Use .map() to return prices increased by 10% (price * 1.1).
// const product4 = products.map((hoho, index) => {
//     return hoho.price+hoho.price*10
// })
// console.log(product4)

// Use .map() to return an array of strings like "Milk - 2500".
// const product5= products.map ((huhu, index) => {
//   return huhu.name+ '-' +huhu.price
// })
// console.log(product5)

var products = [
  { name: "Milk", price: 2500, category: "dairy", inStock: true },
  { name: "Bread", price: 1200, category: "bakery", inStock: true },
  { name: "Cheese", price: 8000, category: "dairy", inStock: false },
  { name: "Apple", price: 500, category: "fruit", inStock: true },
  { name: "Cake", price: 15000, category: "bakery", inStock: false },
  { name: "Banana", price: 800, category: "fruit", inStock: true },
];
//Use .filter() to return only products that are inStock.
const product6=products.filter((heheh, index) => {
    return heheh.inStock;
})
console.log (product6)

// 7.Use .filter() to return only products cheaper than 2000.
// const product7= products.filter((hha, index) => {
//     return hha.price <= 2000
// })
// console.log(product7)

// 8.Use .filter() to return only products in the "dairy" category.
// const product8= products.filter((hhe,index) => {
//     return hhe.category === 'dairy'
// })
// console.log (product8)

// // !!! 9. Use .filter() to return products that are NOT in stock.
// const product8=products.filter((hhi, index) => {
//     return hhi.inStock === 'false'
// })
// console.log(product8)

// // 10. Use .filter() to return products priced between 1000 and 10000.
// const product9=products.filter((hho, index) => {
//     return hho.price >1000 && hho.price<10000
// })
// console.log(product9)

// 1.
const orders1 = [
  {
    id: 1,
    customer: "Bat",
    item: "Laptop",
    qty: 1,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 2,
    customer: "Sara",
    item: "Mouse",
    qty: 4,
    price: 25000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 3,
    customer: "Tem",
    item: "Keyboard",
    qty: 2,
    price: 80000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 4,
    customer: "Bat",
    item: "Monitor",
    qty: 3,
    price: 450000,
    city: "Erdenet",
    paid: true,
  },
  {
    id: 5,
    customer: "Nara",
    item: "Cable",
    qty: 10,
    price: 8000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 6,
    customer: "Sara",
    item: "Laptop",
    qty: 2,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
];
// Return an array of order totals (qty * price) for each order.
const orders11 = orders1.map((hha, index) => {
  return hha.qty * hha.price;
});
console.log(orders11);








// 2.
const orders2 = [
  {
    id: 1,
    customer: "Bat",
    item: "Laptop",
    qty: 1,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 2,
    customer: "Sara",
    item: "Mouse",
    qty: 4,
    price: 25000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 3,
    customer: "Tem",
    item: "Keyboard",
    qty: 2,
    price: 80000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 4,
    customer: "Bat",
    item: "Monitor",
    qty: 3,
    price: 450000,
    city: "Erdenet",
    paid: true,
  },
  {
    id: 5,
    customer: "Nara",
    item: "Cable",
    qty: 10,
    price: 8000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 6,
    customer: "Sara",
    item: "Laptop",
    qty: 2,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
];
// Return strings like "Order 1: Laptop x1" for every order.
const order22 = order2.map((hhe, index) => {
  return `Order ${hhe.id}: ${hehe.item} x ${hhe.qty}`;
});
console.log(order22);







// 3.
const orders3 = [
  {
    id: 1,
    customer: "Bat",
    item: "Laptop",
    qty: 1,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 2,
    customer: "Sara",
    item: "Mouse",
    qty: 4,
    price: 25000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 3,
    customer: "Tem",
    item: "Keyboard",
    qty: 2,
    price: 80000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 4,
    customer: "Bat",
    item: "Monitor",
    qty: 3,
    price: 450000,
    city: "Erdenet",
    paid: true,
  },
  {
    id: 5,
    customer: "Nara",
    item: "Cable",
    qty: 10,
    price: 8000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 6,
    customer: "Sara",
    item: "Laptop",
    qty: 2,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
];
// Return each order's total, but add 10% tax (qty * price * 1.1).
const order33 = orders3.map((hhi, index) => {
  return hhi.qty + hhi.qty * 10 && hhi.price + hhi.price * 10;
});
console.log(order33);






//4.
const orders4 = [
  {
    id: 1,
    customer: "Bat",
    item: "Laptop",
    qty: 1,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 2,
    customer: "Sara",
    item: "Mouse",
    qty: 4,
    price: 25000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 3,
    customer: "Tem",
    item: "Keyboard",
    qty: 2,
    price: 80000,
    city: "Ulaanbaatar",
    paid: true,
  },
  {
    id: 4,
    customer: "Bat",
    item: "Monitor",
    qty: 3,
    price: 450000,
    city: "Erdenet",
    paid: true,
  },
  {
    id: 5,
    customer: "Nara",
    item: "Cable",
    qty: 10,
    price: 8000,
    city: "Darkhan",
    paid: false,
  },
  {
    id: 6,
    customer: "Sara",
    item: "Laptop",
    qty: 2,
    price: 1200000,
    city: "Ulaanbaatar",
    paid: true,
  },
];
// Return an array of objects with only { customer, total } for each order (total = qty × price).
const order44 = orders4.map((hho, index) => {
  return hho.customer + "," + hho.qty * hho.price;
});
console.log(order44);






var orders = [
  {
    id: 1,
    customer: { name: "Bat", city: "Ulaanbaatar", vip: true },
    items: [
      { product: "Laptop", qty: 1, price: 1200000 },
      { product: "Mouse", qty: 2, price: 25000 },
    ],
    paid: true,
  },
  {
    id: 2,
    customer: { name: "Sara", city: "Darkhan", vip: false },
    items: [{ product: "Keyboard", qty: 3, price: 80000 }],
    paid: false,
  },
  {
    id: 3,
    customer: { name: "Tem", city: "Ulaanbaatar", vip: false },
    items: [
      { product: "Monitor", qty: 2, price: 450000 },
      { product: "Cable", qty: 5, price: 8000 },
    ],
    paid: true,
  },
  {
    id: 4,
    customer: { name: "Nara", city: "Erdenet", vip: true },
    items: [{ product: "Laptop", qty: 2, price: 1200000 }],
    paid: true,
  },
  {
    id: 5,
    customer: { name: "Bat", city: "Ulaanbaatar", vip: true },
    items: [{ product: "Cable", qty: 10, price: 8000 }],
    paid: false,
  },
];

// Return an array of just the customer names (item.customer.name).
const orders111 = orders.map((hha, index) => {
  return hha.customer.name;
});
console.log(orders111);






var orders = [
  {
    id: 1,
    customer: { name: "Bat", city: "Ulaanbaatar", vip: true },
    items: [
      { product: "Laptop", qty: 1, price: 1200000 },
      { product: "Mouse", qty: 2, price: 25000 },
    ],
    paid: true,
  },
  {
    id: 2,
    customer: { name: "Sara", city: "Darkhan", vip: false },
    items: [{ product: "Keyboard", qty: 3, price: 80000 }],
    paid: false,
  },
  {
    id: 3,
    customer: { name: "Tem", city: "Ulaanbaatar", vip: false },
    items: [
      { product: "Monitor", qty: 2, price: 450000 },
      { product: "Cable", qty: 5, price: 8000 },
    ],
    paid: true,
  },
  {
    id: 4,
    customer: { name: "Nara", city: "Erdenet", vip: true },
    items: [{ product: "Laptop", qty: 2, price: 1200000 }],
    paid: true,
  },
  {
    id: 5,
    customer: { name: "Bat", city: "Ulaanbaatar", vip: true },
    items: [{ product: "Cable", qty: 10, price: 8000 }],
    paid: false,
  },
];
// Return strings like "Bat from Ulaanbaatar" for each order.
const orders222 = orders.map((hhe, index) => {
  return hhe.customer.name + " from " + hhe.customer.city;
});
console.log(orders222);



var orders = [
  {
    id: 1,
    customer: { name: "Bat", city: "Ulaanbaatar", vip: true },
    items: [
      { product: "Laptop", qty: 1, price: 1200000 },
      { product: "Mouse", qty: 2, price: 25000 },
    ],
    paid: true,
  },
  {
    id: 2,
    customer: { name: "Sara", city: "Darkhan", vip: false },
    items: [{ product: "Keyboard", qty: 3, price: 80000 }],
    paid: false,
  },
  {
    id: 3,
    customer: { name: "Tem", city: "Ulaanbaatar", vip: false },
    items: [
      { product: "Monitor", qty: 2, price: 450000 },
      { product: "Cable", qty: 5, price: 8000 },
    ],
    paid: true,
  },
  {
    id: 4,
    customer: { name: "Nara", city: "Erdenet", vip: true },
    items: [{ product: "Laptop", qty: 2, price: 1200000 }],
    paid: true,
  },
  {
    id: 5,
    customer: { name: "Bat", city: "Ulaanbaatar", vip: true },
    items: [{ product: "Cable", qty: 10, price: 8000 }],
    paid: false,
  },
];
// Return an array of how many products are in each order (item.items.length).
const orders333 = orders.map((hhi, index) => {
  return hhi.items.length;
});
console.log(orders333);




