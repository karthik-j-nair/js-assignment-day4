// � Level 1 – Basic Function, Array & Object Code Tasks (Easy)


// -----------------------------------------------------------------------------------------------


// 1. Write a function `sayHello()` that prints `"Hello JavaScript"`.

function sayHello(){
    console.log("Hello JavaScript");
}
sayHello();


// -----------------------------------------------------------------------------------------------


// 2. Create a function `add(a, b)` that returns their sum and log the result

function add(a,b) {
    return a+b;
}
console.log(add(25, 44));


// ------------------------------------------------------------------------------------------------


// 3. Write a function with a default parameter `name = "Guest"` that prints `"Hi <name>"`.

function greeting(name = "Guest"){
    console.log(`Hi ${name}`);
}
greeting("Karthik");


// -------------------------------------------------------------------------------------------------


// 4. Use rest parameters to make a function that adds unlimited numbers.

function adds(...neu) {
    console.log(neu.reduce(function(acc, val){
        return acc + val;
    }, 0));
}

adds(1,2,3,4,5);


// -----------------------------------------------------------------------------------------------------


// 5. Create an IIFE that prints `"I run instantly!"`.

(function(){
    console.log("I run instantly!");
    
})();


// --------------------------------------------------------------------------------------------------------


// 6. Make a nested function where the inner one prints a variable from the outer one.

function abc() {
    let a = 25;
    cd();
    function cd() {
        console.log(`value of a = ${a}`);
    }
}
abc();


// --------------------------------------------------------------------------------------------------------


// 7. Create an array of 5 fruits. Add one at the end and remove one from the beginning.

let arr = ["mango", "jackfruit", "pineapple", "litchi", "kiwi"];
arr.push("apple")
console.log(arr);
arr.shift()
console.log(arr);


// --------------------------------------------------------------------------------------------------------


// 8. Use a `for` loop to print all elements of an array

let ar = ["ray", "dev", "peter"];
for (let i = 0; i < ar.length; i++) {
    console.log(ar[i]);
}


// --------------------------------------------------------------------------------------------------------


// 9. Create an object `person` with keys `name`, `age`, and `city`, and print each key’s value.

let person = {
    name : "Karthik",
    age : 23,
    city : "Jaipur"
}

for(let key in person) {
    console.log(person[key]);
}


// --------------------------------------------------------------------------------------------------------


// 10. Use `setTimeout()` to log `"Time’s up!"` after 2 seconds.

setTimeout(function(){
    console.log("time's up")
}, 2000)


// --------------------------------------------------------------------------------------------------------



// � Level 2 – Functional Thinking & Logic Tasks (Intermediate)



// --------------------------------------------------------------------------------------------------------


// 1. Write a higher-order function `runTwice(fn)` that takes another function and executes it two times.

function runtwice(fn){
    fn();
    fn();
}

runtwice(()=> {
    console.log("Hello");
});


// --------------------------------------------------------------------------------------------------------


// 2. Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

let abe = 0;
console.log(`a = ${abe}`);
function pureFn(){
    console.log("I am pure");
}
function impureFn(){
    abe++;
    console.log(`I am Impure, abe = ${abe}`);
}
pureFn();
impureFn();


// --------------------------------------------------------------------------------------------------------


// 3. Write a function that uses object destructuring inside parameters to extract and print `name` and `age`.

function per({name, age}) {
    console.log(name, age)
}
per({name: "karthik", age: 23});


// --------------------------------------------------------------------------------------------------------


// 5. Given an array of numbers, use `map()` to create a new array where each number is squared.

let num = [1,2,3,4,7];
let num2 = num.map(function(ele){
    return ele * ele;
});
console.log(num2);


// --------------------------------------------------------------------------------------------------------


// 6. Use `filter()` to get only even numbers from an array.

let evenAr = num.filter(function(ele){
    return ele % 2 === 0;
});
console.log(evenAr);


// --------------------------------------------------------------------------------------------------------


// 7. Use `reduce()` to find the total salary from an array of numbers `[1000, 2000, 3000]`

let salary = [1000, 2000, 3000];
let total = salary.reduce(function(acc,val){
    return acc + val;
},0);
console.log(total);


// --------------------------------------------------------------------------------------------------------


// 8. Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 chars).

let names = ["sita", "po", "meena", "samy"];
let some_ = names.some(function(val){
    return val.length > 3;
})
console.log(`Some - ${some_}`);

let every_ = names.every(function(val){
    return val.length > 3;
})
console.log(`Every - ${every_}`);


// --------------------------------------------------------------------------------------------------------


// 9. Create an object `user` and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.

let usr = {
    name : "karthik",
    age : 23
}
Object.freeze(usr);
usr.name = "Vishmay";
console.log(usr);


let user = {
    name : "karthik",
    age : 23
}
Object.seal(user);
user.name = "Vishmay";
console.log(user);


// --------------------------------------------------------------------------------------------------------


// 10. Create a nested object (`user → address → city`) and access the city name inside it.

let userr = {
    name: "karthik",
    address: {
        city: "Jaipur",
        pin: 302012
    }
}
let {city} = userr.address;
console.log(city);
