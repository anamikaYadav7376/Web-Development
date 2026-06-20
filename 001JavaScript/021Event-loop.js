// callstack --> only one statement will stay here at a time 
// syncronuse = 5s wait for wait function other statements will not be executed till then

// console.log("start");
// function wait (time){
//     const now = new Date().getTime();
//     while(new Date().now()>=now+time){}
//     console.log("time end");
// }

// wait(5000);

console.log("start....");

setTimeout(()=>{
    console.log("hello");
    
},2000)

let id=setInterval(()=>{
    console.log("interval");
    
},2000)

setTimeout(()=>{
    clearInterval(id)
    console.log("end...");
},10000)

// console.log("end...");
