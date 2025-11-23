// Level 1 - Basic Function, Array & Object Code Tasks (Easy)
// 1. Write a function sayHello() that prints "Hello JavaScript".

// function sayHello() {
//     console.log("Hello JavaScript");
// }
// sayHello();

// // 2. Create a function add(a, b) that returns their sum and log the result.

// function add(a, b){
//     return a+b;
// }
// let ans=add(2,3);
// console.log(ans);

// // 3. Write a function with a default parameter name = "Guest" that prints "Hi <name>".

// function greeting(name = "Guest"){
//     console.log(`Hi ${name}`);
// }
// let guest=greeting("mahee");

// 4. Use rest parameters to make a function that adds unlimited numbers.

// function addUnlimited(...nums){
//     let sum=0;
//     nums.forEach(function(val){
//         sum+=val;
//     });
//     console.log(sum);
// }
// addUnlimited(1,2,3,4,5);

// // (or)

// function addUnlimiteds(...nums){
//     let sum=0;
//     for(let i=0;i<nums.length;i++){
//         sum+=nums[i];
//     }
//     console.log(sum);
// }
// addUnlimiteds(1,2,3,4,5);

// (or)

// function addUnlimitedss(...nums){
//     let ans=nums.reduce(function(acc,val){
//         return acc+val;
//     },0);
//     console.log(ans);
// }
// addUnlimitedss(1,2,3,4,5);

// 5. Create an IIFE that prints "I run instantly!".

// (function ekIIFE(){
//     console.log("I run instantly!");
// })();

// 6. Make a nested function where the inner one prints a variable from the outer one.

// function parent(){
//     let a=13;
//     function child(){
//         console.log(a);
//     }
//     child();
// }
// parent();

// 7. Create an array of 5 fruits. Add one at the end and remove one from the beginning.

// let arr=["apple","lemon","grapes","mango","banana"];
// arr.push("pear");
// arr.unshift("orange");
// console.log(arr);

// 8. Use a for loop to print all elements of an array.

// let arr=[1,2,3,4,5];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// 9. Create an object person with keys name, age, and city, and print each key's value.

// let obj={
//     name:"mahee",
//     age:19,
//     city:"Madurai",
// };
// for(let i in obj){
//     console.log(`${i}:${obj[i]}`);
// }

// 10. Use setTimeout() to log "Time's up!" after 2 seconds.

// setTimeout(function () {
//     console.log("Time's up!");
// }, 2000);


// Level 2 - Functional Thinking & Logic Tasks
// (Intermediate)

// 1. Write a higher-order function runTwice(fn) that takes another function and executes it two times.

// function runTwice(fn){
//     fn();
//     fn();
// }
// runTwice(function(){
//     console.log("Hello");
// })

// 2. Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

// function abcd(a,b){
//     console.log(a+b);
// }
// abcd(1,2);
// abcd(1,2);
// let glob=0;
// function dcba(a){
//     glob++;
//     console.log(a+glob);
// }

// 3. Write a function that uses object destructuring inside parameters to extract and print name and age.

// function abcd({name,age}){
//     console.log(name,age);
// }
// abcd({name:"mahee",age:19});

// 4. Demonstrate the difference between normal function and arrow function when used as object methods (the this issue).

// 5. Given an array of numbers, use map() to create a new array where each number is squared.

// let arr=[1,2,3,4,5];
// let newarr=arr.map(function(val){
//     return val**2;
// });
// console.log(newarr);

// 6. Use filter() to get only even numbers from an array.

// let arr=[1,2,3,4,5,6,7,8,9];
// let newarr=arr.filter(function(val){
//     return val%2==0;
// });
// console.log(newarr);

// 7. Use reduce()to find the total salary from an array of numbers[1000, 2000, 3000]`.

// let salary=[1000, 2000, 3000];
// let sum=salary.reduce(function(acc,val){
//     return acc+val;
// },0);
// console.log(sum);

// 8. Create an array of names and use some() and every() to test a condition (e.g., all names longer than 3 chars).

// let names=["Manjul","Bob","Jain","Gautham","Sumi","Kaushal"];
// let ans1=names.some(function(val){
//     return val.length>3;
// })
// console.log(ans1);
// let ans2=names.every(function(val){
//     return val.length>3;
// })
// console.log(ans2);

// 9. Create an object user and test the behavior of Object.freeze() and Object.seal() by adding/changing keys.

// let user1={
//     name:"mahee",
//     age:26,
//     email:"m@gmail.com",
// };
// user1.age=57;
// console.log(user1);
// Object.freeze(user1);//can't modify
// user1.age=17;
// console.log(user1);
// user1.name="Suma";
// console.log(user1);
// let user2={
//     name:"mahee",
//     age:26,
//     email:"m@gmail.com",
// };
// Object.seal(user2);//original object can be modified but no new properties can be added
// user2.name="mithra";
// console.log(user2);
// user2.country="India";
// console.log(user2);

// 10. Create a nested object ( user → address → city) and access the city name inside it.

// let obj={
//     user:{
//         name:"mahee",
//         address:{
//             city:"Bhopal",
//         },
//     },
// };
// let {city}=obj.user.address;
// console.log(city);