// string methods = allow you to maniputate and work with text (strings)

let username = "Solo Leveling"

// to get single element of a string  
// .charAt()

console.log(username.charAt(0));

//  to get first occurence of an charector 
//  .indexof()

console.log(username.indexOf("e"));

//  to get last occurence of an charector 
//  .lastIndexof()

console.log(username.lastIndexOf("e"));

// to get length of a string 
// .length  (not method but similar)

console.log(username.length);

//  to trim leading & trailing whitespace from a string
// .trim()

console.log(username.trim());

//  to get all letters in UpperCase
// .toUpperCase()

console.log(username.toUpperCase());

//  to get all letters in lowerCase
// .toLowerCase()

console.log(username.toLowerCase());

// to reapeat an string
// .repeat()

console.log(username.repeat(3));  // will repeat three time

// to check if string is start with certain charector
// .startsWith()

console.log(username.startsWith(" "));  // return "TRUE" or "FALSE" based on condition


// to check if string is end with certain charector
// .endsWith()

console.log(username.endsWith(" "));  // return "TRUE" or "FALSE" based on condition

// to check an charector in string
// .includes()

console.log(username.includes(" "))  // return "TRUE" or "FALSE" based on condition







let phoneNumber = "123-456-7890"

// to replace charectors 
// .replaceAll( old , new )

console.log(phoneNumber.replaceAll( "-" , "" ));


// to pad a string in start
// .padStart( length of new string , the letter which we want to pad )

console.log(phoneNumber.padStart(17,0));

// to pad a string in end
// .padEnd( length of new string , the letter which we want to pad )

console.log(phoneNumber.padEnd(17,0));