// function fact(n){
//     if(n<1)
//         return 1;
//     return n*fact(n-1);
// }
// // let ans= fact(10)
// // console.log(ans);
// // let ans2= fact(10)

// // function memo (fn){
// //     let cache = {}
// //     if(cache [n]){
// //         return cache[n]   // direct result return from cache
// //     }else{
// //         console.log(fn[n]);  // calculate and store in cache then return
// //         return cache[n]
        
// //     }
// // }



// function memo (fn){
//     let cache = {}
//     return function (n){
//         if(cache [n]){
//             return cache[n]   // direct result return from cache
//         }else{
//             cache[n]= fn[n]
//             return cache[n]
        
//         }
//     }
// }

// let factorial=memo(fact)




// Memo function (higher-order function)
function memo(fn) {
    let cache = {};

    return function (n) {
        if (cache[n] !== undefined) {
            return cache[n]; // return cached value
        } else {
            cache[n] = fn(n); // calculate and store
            return cache[n];
        }
    };
}

// Memoized Fibonacci
let fib = memo(function (n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
});

// Test
console.log(fib(0));  // 0
console.log(fib(1));  // 1
console.log(fib(5));  // 5
console.log(fib(10)); // 55
// console.log(fib(40)); // fast 🚀
