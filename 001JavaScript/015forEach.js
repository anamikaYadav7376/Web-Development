// .forEach() = method used to iterate over elements of an array and apply an specific function(callback)
//    array.forEach(callback)

let number =[1,2,9,6,3]

number.forEach(display)

function display (elements){
    console.log(elements);
    
}

let arr=[23,34,32,67,12]
// fopr traversing
arr.forEach((element,index,arr)=>{
    console.log(element*3);
    
})