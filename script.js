// Q1...
let productname = "laptop";
let price = 999.99;
let inStock = true;
console.log(productname, price, inStock);


// Q2...
let remainder = 27 % 4;
let square = 12 * 2;
let number1 = 8;
let num1++;
let num2 = 15;
num2-=2;



console.log(num2);
console.log(num1);
console.log(square);
console.log(remainder);



// Q3...

let firstName = "alex";
let lastName = "smith";
let fullName = firstName + " " + lastName;

fullName = fullName.toUpperCase()+
fullName.slice(1)toLowerCase();

let length = fullName.length;   


console.log(length);
console.log(fullName);


// Q4...

let temperature = 25;
if (temperature > 30) {
    console.log("It's a hot day");
} else if (temperature >= 20 && temperature <= 30) {
    console.log("plesand day");
} else {
    console.log("cold day");
}


// Q5...


console.log(15 === "15");
console.log(20 >15 && 20 < 25);
console.log(10 !== 10 || 5> 5);


// Q6...

let colors = ["red", "blue", "green", "yellow"];
colors.push("yellow");
color.shift();
colors.splice(1,0,"purple");


console.log(colors);



// Q7...



let fruit = ["apple", "banana", "cherry", "date", "elderberry"];

fruit.splice(2,1);
fruit.splice(2,1,"dragonfruit");

let extendedFruit = fruit.splice(1,3);

console.log(fruit);
console.log(extendedFruit);




// Q8...

let sum = 0;
if (i === 5)   { continue; }
if (i===8)     {break}
  

console.log(i);
 {sum += i;}

console.log("Total Sum:", sum);



// Q9...


let rows = 5;
for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}



// Q10...

let text = "the quick brown fox jumps over the lazy dog";

let position = text.indexOf("fox");
console.log("Position of 'fox':", position);

let extracted = text.slice(10, 19);
console.log("Extracted string:", extracted);

let hasDog = text.includes("dog");
console.log("Contains 'dog':", hasDog);

let charat10 = text.charAt(10);
console.log("Character at index 10:", charat10);




// Q11...


let sentence = " i love javascript and javascript is awesome ";

let firstreplace = sentence.replace("javascript", "coding");

let replacejs=sentence.replaceAll("javascript""js")

let finalSentence = sentence.replace("awsome","awsome".toUpperCase());

console.log(finalSentence);



// Q12...

let numbers = 123.456789;

console .log(num1.tofixed(2));//"123.46";
console.log(Math.round(num));//123;
console.log(Math.floor(num));//123;
console.log(Math.ceil(num));//124;
console.log(Math.tofixed(4));//;"123.4568"





// Q13...


let randint=Math.floor(Math.random()*100)+1;
console.log(randint);

let randdec=Math.random().toFixed(3);
console.log(randdec);

let min = 50;
let max = 75;




let randrange = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randrange);





// Q14...
var str_1= "123";
var num_1= Number(str_1);
var str_2 = "45.67";
var float = parseFloat(str_2);
const num_2 = 789;
var str_3 = num_2.toString();
console.log(typeof true);
// Q15...



// Q16...

function calculateArea(num1 , num2,operator) {//handle devition by 0) 
    if (operator ==="/" && num2 ===0) { return "Error: Division by zero"; }
}
    switch (operator) {
        case "+":
            return num1 + num2;
        case "-":
            return num1 - num2;
        case "*":
            return num1 * num2;
        case "/":
            return num1 / num2;
        default:
            return "Invalid operator";
    }
console.log(calculateArea(10, 5, "+")); // 15
console.log(calculateArea(10, 0, "/")); // Error: Division by zero




// Q17...
let globalcounter = 0;
function incrementCounter() {
    
    let globalcounter =0;

    globalcounter++;//this increments the local  version

    window.globalcounter++;

    console.log ("Local Counter  inside function", globalcounter);  }

incrementCounter();
incrementCounter();

console.log("final global counter value:", window.globalcounter);




// Q18...

let daynumber = 3;
let dayname;


switch (daynumber) {
    case 0:
        dayname = "sunday";
        break;
    case 1:
        dayname = "monday";
        break;
    case 2:
        dayname = "tuesday";
        break;
    case 3:
        dayname = "wednesday";
        break;
    case 4:
        dayname = "thursday";
        break;
    case 5:
        dayname = "friday";
        break;
    case 6:
        dayname = "saturday";
        break;
    default:
        dayname = "Invalid day number";
}
console.log(dayname);  

// Q19...

let count = 10;

while (count >= 1) {
  console.log(count);
  count--;
}
console.log("Blast off!");

let num = 5;
let factorial = 1;

while (num > 0) {
  factorial *= num;
  num--;
}

// Q20...


let enteredPassword = "";
let attempts = 0;
const correctPassword = "secret123";

do {
  enteredPassword = prompt("Enter password:");
  attempts++;
} while (enteredPassword !== correctPassword && attempts < 5);




// Q21...
let q_21_numbers = [12, 45, 78, 23, 56, 89, 34];


let q_21_max = q_21_numbers[0];

for (let i = 1; i < q_21_numbers.length; i++) {
  if (q_21_numbers[i] > q_21_max) {
    q_21_max = q_21_numbers[i];
  }
}

console.log("Maximum value:", q_21_max);


let q_21_sum = 0;

for (let i = 0; i < q_21_numbers.length; i++) {
  q_21_sum += q_21_numbers[i];
}

let q_21_average = q_21_sum / q_21_numbers.length;
console.log("Average:", q_21_average);


let q_21_greaterThan50 = [];

for (let i = 0; i < q_21_numbers.length; i++) {
  if (q_21_numbers[i] > 50) {
    q_21_greaterThan50.push(q_21_numbers[i]);
  }
}

console.log("Numbers greater than 50:", q_21_greaterThan50);


let q_21_reversedArray = [];

for (let i = q_21_numbers.length - 1; i >= 0; i--) {
  q_21_reversedArray.push(q_21_numbers[i]);
}

console.log("Reversed array:", q_21_reversedArray);


// Q22...



// Q24...
function q_24_convertTemperature(q_24_temp, q_24_unit) {
  let q_24_result;

  if (q_24_unit === "C") {
    //Celsius to Fahrenheit
    q_24_result = (q_24_temp * 9 / 5) + 32;
  } else if (q_24_unit === "F") {
    //Fahrenheit to Celsius
    q_24_result = (q_24_temp - 32) * 5 / 9;
  } else {
    return "Invalid unit";
  }

  return q_24_result.toFixed(1);
}

// Q25...
let q_25_cartItems = [];

//Add item to cart
function q_25_addItem(q_25_name, q_25_price) {
  q_25_cartItems.push({
    name: q_25_name,
    price: q_25_price
  });
}

//Remove item by name
function q_25_removeItem(q_25_name) {
  for (let i = 0; i < q_25_cartItems.length; i++) {
    if (q_25_cartItems[i].name === q_25_name) {
      q_25_cartItems.splice(i, 1);
      break;
    }
  }
}

//Calculate total price
function q_25_calculateTotal() {
  let q_25_total = 0;

  for (let i = 0; i < q_25_cartItems.length; i++) {
    q_25_total += q_25_cartItems[i].price;
  }

  return q_25_total;
}

//Apply discount to total
function q_25_applyDiscount(q_25_percent) {
  let q_25_total = q_25_calculateTotal();
  let q_25_discountAmount = (q_25_total * q_25_percent) / 100;
  return q_25_total - q_25_discountAmount;
}

//List item names
function q_25_listItems() {
  let q_25_names = [];

  for (let i = 0; i < q_25_cartItems.length; i++) {
    q_25_names.push(q_25_cartItems[i].name);
  }

  return q_25_names;
}


