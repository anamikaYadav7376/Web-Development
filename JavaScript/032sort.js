//  Sort() = method used to sort elements of an array in place 
// sorts elements of strings in laxicographic order, not alphabetical
// lexicographic = (alphabet + number + symbols) at string



const colors = ["red" , "blue" , "green" , "black" , "white"];

// colors.sort()

// console.log(colors);

let numbers = [1 , 7 , 3 , 0 , 8 ,4 ,10 , 41]

// numbers.sort()
// console.log(numbers);

// ascending order
numbers.sort((a,b)=>a-b);
console.log(numbers);

// Descending order
numbers.sort((a,b)=>b-a);
console.log(numbers);