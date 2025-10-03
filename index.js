// Q1 total an array
const num = [2,5,8,10];
let sum = 0;
let i = 0;

while (i < numbers.length) {
  sum += numbers[i];
  i++;
}

console.log("Sum:", sum); // Output: 25
//Q-2-count odd and even numbers in an array
const numbers = [10, 21, 32, 43, 54, 65, 76];

const counts = numbers.reduce(
  (acc, num) => {
    num % 2 === 0 ? acc.even++ : acc.odd++;
    return acc;
  },
  { odd: 0, even: 0 }
);

console.log("Odd numbers:", counts.odd);   // 3
console.log("Even numbers:", counts.even); // 4


//Q3-capitalize first letter of each word in a string
function capitalizeWords(str) {
  let result = "";
  let capitalizeNext = true;

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (char === " ") {
      result += char;
      capitalizeNext = true; // next character should be capitalized
    } else {
      if (capitalizeNext) {
        result += char.toUpperCase();
        capitalizeNext = false;
      } else {
        result += char.toLowerCase();
      }
    }
  }

  return result;
}

// Example usage
let input = "hello world from javascript";
console.log(capitalizeWords(input)); 
// Output: "Hello World From Javascript"
