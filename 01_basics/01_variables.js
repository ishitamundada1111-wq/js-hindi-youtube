const accountId = 144553
let accountEmail = "hitesh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

//accountId = 2 //not allowed

accountEmail = "hc@gmail.com"
accountPassword = "21212121"
accountCity = "bengalaru"

console.log(accountId);

//prefer not to use 'var'
//coz of issue in block scope and function scope
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
