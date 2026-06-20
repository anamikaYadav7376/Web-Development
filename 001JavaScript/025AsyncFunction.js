// await fun() // we cannot use await outside the async function

// if there is no "await" function it we be act like normal function

// async function fun() {
//     // let a = await 10    // No effect on non time consuming task 
// }



const p= new Promise((resolve)=>{
    setTimeout(()=>{
        resolve("2 sec passed")
    },2000)
})

console.log("start");

// untill await function ,it will run like normal function(straight) but after await it will run 
//  other statement till function will not come from web API
async function fun(){
    console.log("async start");
    const respose = await p;
    console.log(respose);
    console.log("async end");
}

fun()
console.log("end");



// async function always return a promise



// file type should be module if we want to use use await function outside async function