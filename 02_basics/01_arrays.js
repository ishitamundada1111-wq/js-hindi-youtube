const myArr = [0, 1, 2, 3, 4, 5];
const myArr2 = new Array(1,2,3,4);
console.log(myArr[2]);

//array methods

myArr.push(6);//adds 6 to the array
myArr.pop();//removes last element of array
console.log(myArr)

myArr2.unshift(9);//adds the given number in beginning
myArr2.unshift(7);
myArr2.shift();//removes one element in the beginning
console.log(myArr2);

console.log(myArr.includes(8));//false
console.log(myArr.indexOf(2));//if we put a invalid number here, it outputs -1.

const newArr = myArr.join();
console.log(newArr);//is a string
console.log(typeof newArr);//string

//slice-> does not manipulate og array
//splice-> manipulates og array
console.log("A", myArr);

const myn1 = myArr.slice(1,3);
console.log(myn1);
console.log("B", myArr);

const myn2 = myArr.splice(1,3);
console.log("C", myArr);
console.log(myn2);

