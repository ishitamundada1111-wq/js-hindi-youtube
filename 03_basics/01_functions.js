//addition
function add(a, b){//here a, b are parameters
    let c = a+b;
    console.log(c);
}

// add(5,7);//here 5,7 are arguments
// add(3,"4");//js assumed 3 to be a string also giving output 34
// add(3,"a");//->3a
// add("3",null);//3null
// add(3,null)//3

let addition = add(4,6);
console.log(addition)//outputs -> undefined
//this happens coz we did not return anything in the function instead only printed it
//something that is not returned wont be saved in new variable

//so, how to write to get return value?
function add_better(a,b){
    let c = a+b;
    console.log("Ishita");//anything befoe return statement is printed
    return c;
    console.log("Mundada");//anything after return statement is not printed
}

const addition_better = add_better(4,8);
console.log(`Result is ${addition_better}`);

//function login(username){
//OR
function login(username = "sam"){//if you never want to enter the undefined drama, it would print sam for no input and print the input overwrting sam if input is given.
    //if(username === undefined){
    //OR
    if(!username){//we can write this coz undefined is considered false in javascript, so if we passed (username), it would never enter the if block as it enters only in the case of true, therefore we pass (!username)
        console.log("Please enter your username");
        return;
    }
    return `${username} just logged in.`
    
}

console.log(login("Ishita"));
//without writing the function in console.log ie print statement it would not output anything written in return line
//when directly called without console.log it only outputs the print staement into the function
console.log(login());//undefined just logged in


