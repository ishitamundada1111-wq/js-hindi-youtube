// IMMEDIATELY INVOKED FUNCTION EXPRESSIONS(IIFE)
//why we need it
//1-> to prevent and remove the problem from global scope's pollution
//2-> to immedieately activate the database to be worked with.

//()() -> we can execute it in this form
(function chai(){
    //named IIFE
    console.log(`DB CONNECTED`);
})();

//to make both run, not putting a semicolon may create a problem like it is creating here 
//this problem of semicolon occurs while declaring 2 IIFEs in one file.j

(  (name) => {
    //simple IIFE
    console.log(`DB CONNECTED TWO ${name}`);
})('gargi')