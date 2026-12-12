const score = 400;
console.log(score);

const balance = new Number(100);
console.log(balance);
console.log(typeof balance.toString());//converts the type of variable(or constant whatever)
console.log(balance.toString().length);//to find length
console.log(balance.length);//we cant find lenght of a non string type.

//for decimal precision
console.log(balance.toFixed(2));//to fix precision value

const n = 123.8966;
console.log(n.toPrecision(4));//rounds of to required digits. here for 3 we get-> 124

//
const hundreds = 10000000;
console.log(hundreds.toLocaleString('en-US'));//put commas as per US num system.
console.log(hundreds.toLocaleString('en-IN'));//put commas as per INdian num system.
//this laptop has default indian only so () will also give indian.

// ++++++MATHS+++++++++++++++

// console.log(Math.abs(-4));//takes positive of any value entered
// console.log(Math.round(4.5));//rounds off as per math rules
// console.log(Math.ceil(4.5));//takes the upper bound no matter what//rare
// console.log(Math.floor(4.5));//takes the lower bound no matter what//rare
// console.log(Math.min(4,3,5,2,7,1));//minimum of array
// console.log(Math.max(4,3,5,2,7,1));//maximum of array
console.log(Math.random());//gives random output between 0-1
console.log((Math.random()*10)+1);
console.log(Math.floor((Math.random()*10)+1));//just for fun, to get the lowest closest integer

//concept for dice->
const min = 1;
const max = 6;

console.log(Math.floor(Math.random() * (max-min+1)) + min); //*******
//GODDAMN.. THIS IS THE CODE FOR A DICE LESS GOO ^^^^^ UPAR WALA




