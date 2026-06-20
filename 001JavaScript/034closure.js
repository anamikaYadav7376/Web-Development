// closure = A function define inside Another function, the inner function has access to variables and scope of outer function
// Allow for private variables and states maintances used frequently in Js frameworks : react , angular, vue

function counter (){
    let count =0
    let a=100
    return function (){
        count+=5
        a-=10
        console.log(count,a);
        
    }
}
// let Ank= counter()
// Ank()
// Ank()

let Ank = counter()
// console.log(Ank)
Ank()  // 5  90
Ank()  // 10  80

let ans = counter()
Ank()  // 15  70
ans()  // 5 90


