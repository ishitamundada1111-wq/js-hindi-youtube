let score = "33"
let score_wrong = "33abc"

console.log(typeof(score));//shows it is a string

let valueInNumber = Number(score);
let valueInNumber_2 = Number(score_wrong);
console.log(typeof valueInNumber);
console.log(valueInNumber);

console.log(typeof valueInNumber_2);
console.log(valueInNumber_2);//this will output NaN ie not a number as obv we did not enter a valid number there.

// if value contained is null-> we get console.log(valueInNumber); output to be 0;
// if undefined-> output is NaN
// if true-> 1
//if false->0

let isIn = 1;
//we need to convert it into boolean
let inBool = Boolean(isIn);

console.log(typeof inBool)
console.log(inBool)

//1 -> true; 0->false
//"" -> false
//"hitesh" ->true

let n = 67;
let n_s = String(n);
console.log(n_s);
console.log(typeof n_s);

