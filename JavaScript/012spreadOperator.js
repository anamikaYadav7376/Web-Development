// spread operator = ... allows an iterable such as an array and string to be expanded(Unpack the element)

let number = [1,2,3,4,5]

// let maximum = Math.max(number)  // it will not print directly 

let maximum = Math.max(...number)

console.log(maximum);

// can ADD
let fruits = ["Apple" ,"Lichi", "Watermelon","Mango"]
let vegitables = ["Carrotes","Potato","Corriender"]

let food = [...fruits , ...vegitables , "Egg" , "Milk"]

console.log(food);
