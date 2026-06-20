// these are set of async code which will either get executed (everything go well )or not(got error)
// promises status 1. pending 2. fullfilled 3. rejected
// how to create promise
// new Promise((resolve,reject)=>{  // name can be anything but 1st always for fullfilled & 2nd for reject
    // set of async programic
// })


const mypromise = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        let num = Math.random()*10
        if(num<5){  // promise is resolve
            resolve(num)
        }else{  //promises is rejected
            reject(num)
        }
    },2000)
})

mypromise.then((respose)=>{
    console.log(`promise fullfilled ${respose}`);
    
}).catch((err)=>{
    console.log((`promise rejected ${err}`));
    
})


// when promise is  one time resolve then it will not ahgain resolve or reject

// resolve = then , catch = reject




// micro and macro = execute 1.micro(promise) the macro(settimeout)


