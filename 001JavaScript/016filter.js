//  .filter() - take callback as argument , create new array by filtering elements 

// callback return type bool

// let arr=[12,23,34,45,56,67]

// let ans =arr.filter((element,index,arr)=>{
//     if(element>=18) return true;
//     else return false;
// })

// console.log(ans);


let arr=[12,23,34,45,56,67]

let ans =arr.filter((element,index,arr)=>{
    if(element>=18) return element;})

console.log(ans);
