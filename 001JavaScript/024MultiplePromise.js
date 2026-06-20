// to print direct resolve promise

// const p1 = Promise.resolve(20)
// console.log(p1);

const p2 = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("p2 resolve")
    },100)
})

const p3 = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("p3 resolve")
    },150)
})

const p4 = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("p4 resolve")
    },130)
})

// p2.then((Response)=>{
//     console.log(Response);
    
// })

// p3.then((Response)=>{
//     console.log(Response);
    
// })

// p4.then((Response)=>{
//     console.log(Response);
    
// })

//  to handel all the promises 
// promise.all = array of promise

// const results =Promise.all([p2,p3,p4])
// results.then((Response)=>{
//     console.log(Response)
// }).catch((err)=>{
//     console.log(err);
// })


// // when any of promise is rejected all the other promise also will be rejected 👇🏻


// const p2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("p2 resolve")
//     },100)
// })

// const p3 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         // resolve("p3 resolve")
//         reject("p3 is rejected")
//     },150)
// })

// const p4 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("p4 resolve")
//     },130)
// })

// const results =Promise.all([p2,p3,p4])
// results.then((Response)=>{
//     console.log(Response)
// }).catch((err)=>{
//     console.log(err);
// })





// promise.any = return only one promise which is resolve first
// error will come only when all the promises will be rejected

// const results =Promise.any([p2,p3,p4])
// results.then((Response)=>{
//     console.log(Response)
// }).catch((err)=>{
//     console.log(err);
// })



// promise.race = first promise ko return krna jo sbse km time le rha h

const results =Promise.race([p2,p3,p4])
results.then((Response)=>{
    console.log(Response)
}).catch((err)=>{
    console.log(err);
})