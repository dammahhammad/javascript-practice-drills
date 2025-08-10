const first = 10;

// function x() {
//     var a = 10;
//     function y() {
//         var b = 20;
//         console.log(a + b);
//     }
//     return y;
// }

// var z = x();
// console.log(z);

// z();

// function x(){
//     var a = 10;
//     setTimeout(function(){
//         console.log(a);
//     }, 1000);
// }

// x();

// const data = document.getElementById('name');
// console.log(data.innerText);
// // console.log(data[0].innerText);
// document.getElementById('myButton').addEventListener('click', function() {
//     data.innerText = 'Changed';
//     setTimeout(function(){
//         data.innerText = 'Changing back in 3';
//     }, 1000);
//     setTimeout(function(){
//         data.innerText = 'Changing back in 2';
//     }, 2000);
//     setTimeout(function(){
//         data.innerText = 'Changing back in 1';
//     }, 3000);
//     setTimeout(function(){
//         data.innerText = 'Hammad';
//     }, 4000);
// });

const users = [
  { firstName: "akshay", lastName: "saini", age: 26 },
  { firstName: "donald", lastName: "trump", age: 75 },
  { firstName: "elon", lastName: "musk", age: 50 },
  { firstName: "deepika", lastName: "padukone", age: 26 },
];

// ["akshay", "deepika"]

const output = users.reduce(function (acc, curr) {
  if (curr.age == 26) {
    acc.push(curr.firstName);
  }
  return acc;
}, []);

async function processNumbers(nums) {
  const sum = nums.reduce((acc, curr) => acc + curr, 0);
  const evens = nums.filter((val) => val % 2 === 0);
  const odds = nums.filter((val) => val % 2 !== 0);
  const largest = nums.reduce((val, curr) => (val > curr ? val : curr), 0);
  const doubles = nums.map((val) => val * 2);
  //   return { sum, evens, odds, max, doubled };
  return {
    sum: sum,
    evens: evens,
    odds: odds,
    max: largest,
    doubled: doubles,
  };
}

processNumbers([-1, -20, -3, -4, -5, -6]);

// console.log(output);

function capitalizeFirstLetter(param){
  if (param.length === 0) return
  let arr = param.split("");
  arr[0] = arr[0].toUpperCase();
  return arr.join();
}

findLongestWord("The quick brown fox jumps over the lazy dog"); // "jumps"
findLongestWord("I love JavaScript"); // "JavaScript"

function findLongestWord(param){
  if (param.length === 0) return '';
  let arr = param.split(" ");
  return arr.reduce((acc, curr) => acc.length > curr.length ? acc : curr);
}

filterFalsy([0, "hello", false, "", 42, null, "JS", undefined, NaN]);
// Output: ["hello", 42, "JS"]

function filterFalsy(param) {
  return param.filter(val => val !== false && val !== 0 && val !== "" && val !== null && val !== undefined && !Number.isNaN(val))
}

const userss = [
  { name: "Alice", country: "USA" },
  { name: "Bob", country: "India" },
  { name: "Charlie", country: "USA" },
  { name: "Daniel", country: "India" },
  { name: "Eve", country: "Germany" }
];

const sol = groupByCountryRefactored(userss);
console.log(sol, "groupByCountry");

function groupByCountry(users) {
  const sol = {};
  let countries = [];
  let counter = 0;
  for (let i = 0; i < users.length; i++) {
    countries.forEach(element => {
      if (users[i].country === element){
         counter++;
      }
    });
    if (counter === 0) {
      countries.push(users[i].country);
    } else {
      counter = 0;
    }
  }

  for (let i = 0; i < users.length; i++) {
    countries.forEach(country => {
      if (!sol[country]) {
        sol[country] = [];
      }
    
    if (country === users[i].country){
      sol[country].push(users[i]);
    }});
  }

  return sol;
}

function groupByCountryRefactored(users){
  const sol = {};

  for (let i = 0; i < users.length; i++) {
    const country = users[i].country;
    if (!sol[country]){
      sol[country] = [];
    }

    sol[country].push(users[i]);
  }

  return sol;
}