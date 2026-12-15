const coding = ["js", "ruby", "java", "python", "cpp"]

const values = coding.forEach((item) => {
    console.log(item);
})

const values_2 = coding.forEach((item) => {
    console.log(item);
    return item;
})

console.log(values);//values would be printed but code wouldnt return anything and undefined would come printed at the end
console.log(values_2);//still doesnt return anything


//+++++++++++++++++++++++++++++++++++++++++++


//filter
const numbers = [1,2,3,4,5,6,7,8,9,10]

let newNums = numbers.filter( (num) => num > 4)
console.log(newNums)

let newNums_2 = numbers.filter( (num) => {
    num > 4;
})

console.log(newNums_2);//returns an empty array as we did not put a return keyword in the above syntax

let newNums_3 = numbers.filter( (num) => {
    return num > 4;
})

console.log(newNums_3);//does it the exact way we want. Hence, return keyword is important.

//without using filter and with using for each

const numbers2 = [];

numbers.forEach( (num) => {
    if(num > 4){
        numbers2.push(num)
    }
})

console.log(numbers2);