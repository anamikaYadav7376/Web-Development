// This = refersece to the object where THIS is used 
// (the object depends on the immideates context)

// person.name = this.name


const person1 = {
    name : "Ank",
    favFood : "Fulki",

    // here we are using "This" keyword within the person! contex 
    sayHello : function() { console.log(`Hi! I'm ${this.name}`)},
    eat : function(){console.log(`Hi! I like ${this.favFood}`)}

}

person1.sayHello()