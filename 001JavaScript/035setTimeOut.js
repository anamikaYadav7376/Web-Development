// setTimeout() = function in jave script that allow you to schedule the execution of a function after an amount of time(MilliSecond)
// times are approximate (varies ased on workload of javaScript runtime environment)

//  setTimeout ( callback , delay )


function sayHello(){
    window.alert("Hello")
}

setTimeout(sayHello, 3000)


// clearTimeout function to clear setTimeout function
// but we need to take variable

const clearId = setTimeout(sayHello, 3000)
clearTimeout(clearId)

