// currying --> make each argument of function independent to eachother;

// function add(a,b,c){
//     return a+b+c;
// }

// // they are dependent on eachother
// // add(2,3,4) //9

// // independent
// add(2)(3)(4) //9


// function sum(a){
//     return function(b){
//         return function(c){
//             return a+b+c;
//         }
//     }
// }
// console.log(sum(2)(3)(4));


add();
add(1)();  //1
add(1)(2)();  //2

function add(nums){
    if(!nums)
        return 0;
    else{
        return function helper(v){
            // base case
            if(!v)
                return nums;
            // recusive
            nums += v;
            return helper;
        }
    }
}
console.log(add(2)(4)());

