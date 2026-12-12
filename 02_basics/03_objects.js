// singleton -> constructor se hamesha singleton banega -> 
//Object.create -> this method is constructor method

// object literals(literals se singleton nhi banta)

const mySym = Symbol("key1");

const user = {
    name: "Hitesh",
    "full name":"hitesh choudhary",
    mySym: "mykey1",//here this would be accessed as string and not a symbol.
    [mySym]: "mykey1",//now this is accessed as symbol
    age: 19,
    location: "jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["monday", "saturday"]

}

console.log(user.email);
//OR
console.log(user["email"]);

//knowing this method is imp coz the way we declared this here, can only be access by this method
console.log(user["full name"]);

console.log(user.mySym);//accessed as string
console.log(user[mySym]);// type -> string as it checks the datatype of the value stored inside the property, not the datatype of the key.

//overwriting/ changing values
user.age = 18;

//to stop propogating changes
//Object.freeze(user);

user.age = 25;//this change wont be propogated as we freezed before it.

console.log(user)

user.greeting = function(){
    console.log("Hello JS user");
}

console.log(user.greeting);//will output [Function(anoymous)]
console.log(user.greeting());

user.greeting2 = function(){
    console.log(`Hello JS user, ${this.name}`)
}

console.log(user.greeting2());