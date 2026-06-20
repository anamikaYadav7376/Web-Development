// string slicing = creating a substring from a portion of an another string

//  string.slice(start,end+1)  = wil not alter the original string just demonstrat
// do not include last index so +1

const fullName = "Solo Leveling"

let firstName = fullName.slice(0,4)
let lastName = fullName.slice(5,14)

console.log(firstName);
console.log(lastName);

let firstChar = fullName.slice(0,1)
console.log(firstChar);


let lastChar = fullName.slice(-1)  // negative indices print from last and it start with 1 
console.log(lastChar);

