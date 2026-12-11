// Primitive Datatype
/*7 types
:string,number,boolean,null, undefined, symbol, BigInt
 */

//Imp Ques: is javascript statistically typed or dynamically typed language? ->  

//SYMBOL->
const Id = Symbol('123')
const Id_2 = Symbol('123')
console.log(Id === Id_2)//false cause that is how symbol is

const bigNum = 345678287910987054923n;
console.log(typeof bigNum)//BigInt coz we put a 'n' in the end

const temp = null;
console.log(typeof temp);//gives type-> obejct instead of null

// Reference datatype/ non primitive datatype
/*Array, Objects, Functions*/

const heros = ["shaktiman", "naagraj", "doga"]//array

let info = {
    name: "hitesh",
    age: 22,
}//objects//datatype-> object

const myFunc = function(){
    console.log("Hello World");
}//function//datatype function-> but thi is called object function only.

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//Memory Allocation
//types of memory: stack (Primitive mai use hoti hai), heap(non-primitive mai use hoti hai)

//stack->
let name = "ishita"
let name_2 = name;
name_2 = "riya"
console.log(name);
console.log(name_2);
//in here the original variable does not change because a copy is stored and the initial is not modified.

//heap->
let infom = {
    email: "ishita@google.com",
    insta: "ishitazz11"
}

let infom_edited = infom;
infom_edited.insta = "ishita.mundada";

console.log(infom.insta);
console.log(infom_edited.insta);
//here the change occurs in both coz no copy is made and original one is altered entirely-> cause they are stored in a heap


