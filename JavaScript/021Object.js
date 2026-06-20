// Object = A method of related properties and/or methods
// can represent real world objects (people , project ,places)

// object = { Key : value,
//             function() }


let Ank={
    "good name": "Anamika",
    home:"Mau",
    age : 18,
    ".": "dot key",
    "":"Empty key",

    sayHello : function(){console.log("Hi! my name is Ank")}
}

console.log(Ank.age);    // (.) for single key
console.log(Ank["good name"])  // can not use(.) for string key

Ank.sayHello()


