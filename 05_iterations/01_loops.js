//for
for(let j = 0; j <10;j++){
    if(j == 5){
        break;//anything 5 onwards is not printed
    }
    console.log(j);
}

for(let j = 0; j <10;j++){
    if(j == 5){
        continue;//5 is not printed
    }
    console.log(j);
}

//while
let i = 0;
while (i <=10) {
    console.log(`value of index is ${i}`);
    i+=2;
}

let myArr = ['flash', 'batman', "superman", "spiderman"];
let arr = 0;
while(arr < myArr.length){
    console.log(myArr[arr]);
    arr++;
}

//do while loop
let score = 1;
do{
    console.log(`score is ${score}`);
    score++
}while (score<=7) 

//special case-> here door is 8 would be printed as print pehle hota hai firr condito check hoti hai
let door = 8;
do{
    console.log(`door is ${door}`);
    door++
}while (door<=7) 
    
