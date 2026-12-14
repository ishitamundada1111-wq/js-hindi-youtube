const tinderUser = new Object();//singleton object
//OR
const tind_user = {};//non singleton object

console.log(tinderUser);

tind_user.id = "123abc"
tind_user.name = "ishita"
tind_user.isLoggedIn = false

const regularUser = {
    email: "ish@gmail.com",
    fullname : {
        userfullname: {
            firstname: "ishita",
            lastname: "mundada"
        }
    }
}

//to access object in object
console.log(regularUser.fullname.userfullname.firstname);


//Combining Objects
const obj1 = {1: "a", 2:"b"}
const obj2 = {3: "a", 4:"b"}

const obj3 = {obj1, obj2}
console.log(obj3);//again combines them as two objects in an object, not how we want

//better way
const obj3_better = Object.assign({}, obj1, obj2, tind_user);//the format is(target, source)
console.log(obj3_better);

//best way
const obj3_best = {...obj1, ...obj2};
console.log(obj3_best);


//DATABASE se aaye hue -> we often use objects inside array.
const users = [
    {},
    {},
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id:2,
        email: "g@gmail.com"
    }
]

//HIGHLY USEFUL methods
console.log(tind_user);
console.log(Object.keys(tind_user));//this outputs an array of keys.
console.log(Object.values(tind_user));//this outputs an array of values.
console.log(Object.entries(tind_user));//this outputs an array of arrays with inside arrays of form ['key','value']

//useful while debugging
console.log(tind_user.hasOwnProperty('isLoggedIn'))//true

//OBJECT DE-STRUCTURE AND JSON API
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

//for big big codes, writing course.courseInstructor again and again is not feasible
//therefor, we got this syntax=>
const {courseInstructor: ins} = course;
console.log(ins);

//JSON
//common first way:
// {
//     "name":"hitesh",
//     "coursename":"js in hindi",
//     "price":"free"
// }

//second way -> array form
[
    {},
    {},
    {}
]
