// .reduce() = reduce the element of n array to a single value


const prices = [3,7,13,30,70]

let total = prices.reduce(sum)
console.log(`$${total.toFixed(2)}`);


// sum( accumulator (Previous element), elements (Next element) )
function sum (acc,ele){
    return acc + ele 
}


// core parameters = 1. accumulator : The accumulated result returned from the previous iteration.
//                   2. currentValue: The item in the array currently being processed.
// optinal = initialValue : The value to initialize your accumulator on the first iteration


let ans = prices.reduce((Element,acc)=>{
    return Element + acc

},0)  // 0 is initial value 

console.log(ans);
