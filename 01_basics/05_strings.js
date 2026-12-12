const name = "Ishita"
const n = 7;

console.log(name+n+" value");
//but this is outdated

console.log(`hello my name is ${name} and my jersey number is ${n}`);
//this is latest

const gameName = new String('hiteshhc')
console.log(gameName);
console.log(gameName[0]);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));
console.log(gameName.length);

//substring
const play = "ishita-best";
const newString = play.substring(0,4);//we cannot give negative values here.it wont obey and print from 0th index anyways.
console.log(newString);

//slice
const newString_2 = play.slice(-8, 6);//we can give negative values in slice
console.log(newString_2);

//trim
const newString_3 = "       ishita   "
console.log(newString_3.trim());
console.log(newString_3);

//replace
const url = "https://hitesh.com/hitesh%20choudhary";
console.log(url.replace('%20','-'));

//includes-> to check is something is in our string.
console.log(url.includes("ishita"));

//split
const str = "i love you ishita you are phenomenal.";
console.log(str.split(' '));//outputs an array with different words(spaced) in different blocks.

