let student = {
    name : "Anamika",
    age : 30,
    adress : "Mau"
}

// console.log(student );  // in json 


console.log(typeof(student));

// convert JSON in string in same memory location as we assign it to same variable

student = JSON.stringify(student)

console.log(typeof(student));

// console.log(student);


//  covert string in JSON

student = JSON.parse(student)
console.log(typeof(student));

// console.log(student);





