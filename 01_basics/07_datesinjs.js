//dates

let date = new Date()
console.log(date);//not kinda readable
console.log(date.toString());//date with time(24-hour) in Day Month Date format
console.log(date.toDateString());//only date, no time, same format as above
console.log(date.toLocaleString());// date with time(12-hour) in DD-MM-YYYY format
console.log(date.toLocaleDateString());//only date, no time, same format as above
console.log(date.toISOString());//idk, not readable
console.log(date.toJSON());//giving same output as above
console.log(date.toLocaleTimeString());//only time in 12 hour format
console.log(date.toTimeString());//only time in 24 hr format
console.log(date.toUTCString());//no idea

//time everywhere here is hour:minute:second pm/am

console.log(typeof date);//object

let date_created = new Date(2023, 0, 23, 15 ,3,72)//month start from 0th index
console.log(date_created.toLocaleString());// 23/1/2023, 3:04:12 pm

let date_created2 = new Date("2023-01-14");//YYYY-MM-DD
console.log(date_created2.toLocaleString());

let date_created3 = new Date("11-12-2025");//MM-DD-YYYY
console.log(date_created3.toLocaleString());

let myTimeStamp = Date.now();
console.log(myTimeStamp);
console.log(date_created3.getTime());
//in both the cases above we get time in millisecond
console.log(Math.floor(Date.now()/1000));//to get in seconds

let newDate = new Date();
console.log(newDate.getDay());
console.log(newDate.getMonth() + 1);
console.log(newDate.getFullYear());

ish = newDate.toLocaleString('default', {
    weekday: "long",
})

console.log(ish);