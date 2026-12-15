const numbers = [1,2,3]

const total = numbers.reduce(function (acc, curval) {
    console.log(`accumulator: ${acc} & current value: ${curval}`)
    return acc + curval
}, 0)

console.log(total);

//writing same thing in arrow function
const total_arrow = numbers.reduce((acc, curval) => acc+curval, 3 )

console.log(total_arrow)

const shopping_cart = [
    {
        itemName: "python course",
        price: 99
    },
    {
        itemName: "mobile dev course", 
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

//function to be introduced: prices in the shopping cart have to be added
const sum_prices = shopping_cart.reduce( (acc, item) => acc + item.price, 0 )
console.log(sum_prices)