//IN
const myObject = {
    js: 'javascript',
    cpp: "C++",
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject){
    console.log(key);//will only output keys like js, cpp, rb, swift ,etc
    console.log(myObject[key]);//will only output values
    console.log("Combining")
    console.log(`${key} is the shortcut for ${myObject[key]}`);
    console.log("");
}

const prog = ["js", "rb", "py", "java", "cpp"]

for(const k in prog){
    console.log(k);
}//will print indexes instead of actual values

for(const k in prog){
    console.log(prog[k]);
}

//maps are not iteratable, therefore we cant write/ print them using for-in loops