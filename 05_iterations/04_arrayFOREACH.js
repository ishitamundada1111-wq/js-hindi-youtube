const coding = ["js", "ruby", "java", "cpp", "python"];

coding.forEach( function (item) {
    console.log(item);
} )

//doing the same using arrow functions

coding.forEach((value) => {
    console.log(`language is ${value}`);
})

//if the function to be taken in action is already made outside

function printMe(item){
    console.log(item);
}

coding.forEach(printMe);//keep in mind we do printMe here instead of printMe() i.e we only give referene and our forEach loop executes by itself.

coding.forEach((item, index, arr) => {
    console.log(item, index, arr);
})

//significance of for each for objects in arrays

const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    }
    ,{
        languageName: "python",
        languageFileName: "py"
    }
]

myCoding.forEach( (item) => {
    console.log(`${item.languageName} is also known as ${item.languageFileName}.`);
})