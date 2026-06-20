// 
const fs = require("fs")
console.log("fs");

console.log("Hey Babe! Are you ready to code??");

// // sync -> blocking operation
// let result = fs.readFileSync('txt.txt',"utf8");  

// console.log(result);

// // result will take time as it have hundred lines of code then it will print "did you code?"




// this will keep async program in "pending list" and other code will be executed.
//  when async code take its time then it will be printed 
// async -> non-blocking operations

fs.readFile('txt.txt' , "utf8", (error,data)=>{
    if(error){
        throw error;
    }else{
        console.log(data);
    }
})

console.log("Did you code ?");

