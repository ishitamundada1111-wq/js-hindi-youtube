//look, understanding the problem

//var c =300;
let a =300

if(true){//BLOCK SCOPE
    let a =10;
    const b =20;
    //var c = 30;
    //OR
    //c =30;
    //console.log("INNER: ", a);//prints inner a
}

//console.log(a);//will output a is not defined if a is not defined outside block scope
//console.log(b);//will output b is not defined
//console.log(c);//BUT WILL NOT OUTPUT C IS NOT DEFINED CAUSE IT IS DEFINED AS VAR(even when we did not give var c outside the if block)

//whatever we write in global scope is available in block scope but
//whetever we write in block scope is not availble in global scope excpet its the problematic VAR

//scope in node(in like here where we write node command in terminal) and
//scope in windows(in like inspect->console), is different.

function one(){
    const username= "ishita";
    
    function two(){
        const website = "youtube";
        console.log(username);
    }
    //console.log(website);-> will give error cause block scope ke elements global scope mai use nhi hote
    two();

}

one();

//++++++++++++++++++++++++++++++INTERESTING++++++++++++++++++++++++++++
console.log(addone(5))
function addone(num){
    return num + 1
}
//in the above method we can call first and declare later and it would not give any error

//another way of declaration
//console.log(addTwo(8))-> will create problem in this case
const addTwo = function(num){
    return num + 2;
}
//in the above we have to declare before calling
console.log(addTwo(5));//no problem therefore