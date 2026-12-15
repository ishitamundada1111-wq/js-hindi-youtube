/*if (true){
//WILL BE EXECUTED
}

if (false){
//WILL NOT BE EXECUTED
}*/

const loggedIn = true;
if(loggedIn){
    console.log("user is logged in")
}

//= -> assignment
//== -> comparison, eg-> 2 = "2"-> true
//=== -> comparison(keeping type in mind also), eg-> 2 = "2"-> false
//!== -> ulta of above line

//SCOPE
const score =200;
if(score > 100){
    const power = "fly"
    console.log(`user power: ${power}`)
}

//console.log(`user power: ${power}`) -> is invalid as poweer is not defined outside block scope.

//not a good code
const balance = 1000;
if(balance > 500) console.log("test"),console.log("test2");

const userLoggedIn = true;
const debitCard = true;

if(userLoggedIn && debitCard){
    console.log("Allow to buy course");
}
// && -> 'AND' case
//similarly we can use || for 'OR' case
