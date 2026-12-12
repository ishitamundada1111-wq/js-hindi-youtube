const marvel = ["thor", "ironman", "spiderman"];
const dc = ["superman", "flash", "batman"];

// marvel.push(dc);
// console.log(marvel);
// the arrays did not get mergd. instead array ke andar array aa gya.
//arrays in js input different types of datastypes. so it takes dc as one element
//console.log(marvel[3][1]);//to access flash

const all = marvel.concat(dc);//gives a completely new array
console.log(all);

/*two differences between push and concate
1. push imputs array as an element while concate actually merges arrays and outputs a new array.
2. push changes the array, so anywhere further we would get modified array only,
therefore here we had to comment out the push thing to see how concat works clearly,
however we could have seen otherwise, but just to be clear.
while concate only modifies the array for that particular step. therefore,
here we had to store it in a variable to actually see its effect. */

//SPREAD OPERATOR
//(peference over concate) cause we can add multiple arrays instead of just two(in concate)
const all_new = [...marvel, ...dc];
console.log(all_new);

//simplifying values for complex arrays.
const arr = [1,2,3, [4,5,6], 7, [6,7,[4,5]]];
const arr2 = arr.flat(Infinity);
console.log(arr2)

//asking if input is an array
console.log(Array.isArray(["ishita"]));//true
console.log(Array.isArray("ishita"));//false

//creating arrays
console.log(Array.from("ishita"));
console.log(Array.from({name: "hitesh"}));//js would not be able to create an array using this.
//because it is confused about which key to consider for array separation.
//interesting case

//creating arrays from individual variables
let score1 = 100;
let score2 = 200;
let score3 = 300;
console.log(Array.of(score1, score2, score3));

