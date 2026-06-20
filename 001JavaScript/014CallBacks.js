// callback = a function that is passed to another function in argument

// used to handel asynchronus oprations 
// 1. Reading a file
// 2. Network request
// 3. Interecting with database

// "Hey! when you are done, call this next"
// to insure that a function is executing after another


hello(goodBye)

function hello(callback){
    console.log("Hello");
    callback();
    
}

function goodBye(){
    console.log("bye bye");
    
}




sum(display,2,3)

function sum(callback,x,y){
    let result = x + y
    callback(result)
}

function display(result){
    console.log(result);
    
}

// when we start program sum function start to execute 
//  here callback is display so we execute then 

