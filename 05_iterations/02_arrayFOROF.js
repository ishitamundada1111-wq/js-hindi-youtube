//OF

const arr = [1,2,3,4,5]

for(const num of arr){
    console.log(num);
}

const greetings = "Hello world!"
for(const greet of greetings){
    console.log(`Each char is ${greet}`);
}

//MAPS
const map = new Map()
map.set('IN', "India");
map.set('US', "United States of America");
map.set('FR', "France");
map.set('IN', "India");//never double printing the same data
map.set('US', "America");//appends the name

console.log(map);

for(const key of map){
    console.log(key);//outputs each element of map in the form of array of each element
}

for(const [key, value] of map){
    console.log(key, '->', value);
}

const myObject = {
    'Game1' : 'NFS',
    "Game 2" : 'Spiderman'
}

for(const [key, value] of myObject){
    console.log(key, ':-', value);
}//will give error coz objects are not iteratable.
// i.e OF syntax does not work for objects