//  Map - if we have to apply same operation on all the element of the array
// return new array

// Map (pre define higher order function) -- takes callback in argument

let arr =[12,23,34,45,56,67]
// argument -- callback fn

// let ans = arr.map(()=>{})
// console.log(ans);



let ans = arr.map((element,index,arr)=>{
    // console.log(element,index,arr);
    return element*3
    
})
console.log(ans);
