console.log("2">1);//"2" is converted into int and safely compared.
console.log("05">10);

console.log(null > 0);//false
console.log(null == 0);//false
console.log(null>=0);//true

/*
the reason is that an equality echeck == and comparisons
> < <= >= work differently.
comparisons convert null to a number, treating it as 0.
that's why null >= 0 is true and null > 0 is false.
*/ 

//undefined gives false with all the operators.

//******
//=== -> strict check
console.log("2" === 2);//this check gives false, cause datatype matters here