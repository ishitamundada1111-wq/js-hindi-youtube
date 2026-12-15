let userEmail = "h@hitesh.ai"//true
userEmail = "";//false
userEmail = [];true


if(userEmail){
    console.log("GOt user email");
}else{
    console.log("dont have user email");
}

/*FALSY VALUES
false, 0, -0, BigInt 0n, "", null, undefined, NaN
*/
/*TRUTHY VALUES
[], "0", 'false', "false" , " "*, {}, function(){} */

//how to check if array is empty or not
if(userEmail.length === 0){
    console.log("Array is empty")
}

//how to check if object is empty or not
const emptyObj = {   }
if(Object.keys(emptyObj).length === 0){
    console.log("The object is empty")
}

//REMEMBER FOR INTERVIEWS
//false == 0 -> true
//false == '' -> true
//0 == '' -> true

//NULLISH COALESCING OPERATOR (??): null undefined

let val1;
val1 = null ?? 10;
val2 = undefined ?? 7;
val3 = null ?? 10 ?? 16//pehle jo milega usse hi aasign karega ie 10 here
//10 toh asie hi likh diya hai actually mai ek complex database fucntion hota hai
//like use  is ki agar uss function se kuch aa rha hai toh le aao warna null assign kar dege taki aage ka program ruke na

console.log(val1);
console.log(val2);
console.log(val3);

//TERNIARY OPERATOR
//condition ? true: false
const price = 10;
price<=80 ? console.log("less than 80") : console.log("greater than 80");
