//Shopping cart type things

function total(...num1){//returns all the given inputs in the form of an array
    return num1;
}

console.log(total(200,300,400));

function total_2(val1, val2, ...num1){
    
    return num1;//only returns array of values except first two.
}

console.log(total_2(20, 500, 4300, 300));


//passing and using objects in a function
const user = {
    username: "hitesh",
    price: 199,
}

function handleObject(anyObject){
    console.log(`username is ${anyObject.username} and price is ${anyObject.price}`);
}

handleObject(user);
//OR
handleObject({
    username: "ishita",
    price: 399,
})

//passing and using arrays in function
const arr = [200,400,100,600];

function SecondValue(getArray){
    return getArray[1];
}

console.log(SecondValue(arr));
//OR
console.log(SecondValue([2,5,3,5,3,2,3]));
