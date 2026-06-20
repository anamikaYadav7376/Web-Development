// destructuring = extract values from arrays and objects,then assignment to variables in a convenient way
// kind of unpaking
//  [] = to perform array destructuring
//  {} = to perform object destructuring



// //  swap the values of two variables 

// let a = 1;
// let b = 2;
// [a,b] = [b,a]  // array destructuring []
// console.log(a);
// console.log(b);







// // Swap two variable in an array

// const colors = ["red" , "blue" , "green" , "black" , "white"];

// [colors[0],colors[4]] = [colors[4],colors[0]]

// console.log(colors);








// // assign array elements to a variable

// const colors = ["red" , "blue" , "green" , "black" , "white"];

// const [firstColor,secondColor,thirdColor, ...extractColors]=colors
// console.log(firstColor);
// console.log(secondColor);
// console.log(thirdColor);
// console.log(extractColors);






// // extract values from object

// const person1 = {
//     firstName : "Anamika",
//     lastName : "Ydv",
//     age : 19,
//     job : "student"
// }

// const person2 = {
//     firstName : "patrik",
//     lastName : "star",
//     age : 25,
// }

// // const {firstName , lastName, age , job} = person1

// // console.log(firstName);
// // console.log(lastName);
// // console.log(age);
// // console.log(job);


// // we can set properties also if someone do not have (defalt values)
// const {firstName , lastName, age , job = "Unemployed" } = person2

// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job);





// destructure in function parameters

function desplayPerson({firstName,lastName,age,job="Unemployed"}){
    console.log(`Name : ${firstName} ${lastName}`);
    console.log(`Age : ${age}`);
    console.log(`Job : ${job}`);
    
}
const person1 = {
    firstName : "Anamika",
    lastName : "Ydv",
    age : 19,
    job : "student"
}

const person2 = {
    firstName : "patrik",
    lastName : "star",
    age : 25,
}
desplayPerson(person1)
desplayPerson(person2)
