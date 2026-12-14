const user = {
    username: "ishita",
    price: 999,

    welcomeMsg: function(){
        console.log(`${this.username}, welcome to website`);
        console.log(this);
        //here this means current context
    }

}

user.welcomeMsg()
user.username = "sam";
user.welcomeMsg()

//************another example for another output */
const user_2 = {
    username: "ishita",
    price: 999,

    welcomeMsg: function(){
        console.log(`${this.username}, welcome to website`);
        console.log(this);
        //here this means current context
    }

}

console.log(this);//outputs empty parenthesis{}
//but when run in inspect -> console it would otuput some different shit.

function chai(){
    console.log(this);
}

chai();

function coffee(){
    let username = "hitesh"
    console.log(this.username);
}

coffee()//would output undefined
//we can conclude we can use 'this.smtg' in objects but it is not working in functions


//Writing functions using arrow functions
const hotchoco = () => {
    let username = "ishita"
    console.log(this.username);//undefined
    console.log(this);//{}
}
hotchoco();

//implicit return
const AddTwo = (num1, num2) => (num1 + num2)//OR => num1 + num2
console.log(AddTwo(3,4));
//this parenthesis() thing is important while returning things such as objects
const lmao = () => ({username: "ishita"})
console.log(lmao())