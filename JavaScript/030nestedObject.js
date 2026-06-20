// nested object = object inside of other objects
// allow you to represent more complex data structures child object is enclose by parent object

// let Ank={
//     "good name": "Anamika",
//     home:"Mau",
//     age : 18,
//     address :{
//         temp:{
//             dist:"Gaziabad",
//             state:"up"
//         },
//         permanent:{
//             dist:"Mau",
//             state: "up"
//         }
//     },
//     display:()=>{
//         console.log("hi");
        
//     }
// }

// console.log(Ank.address.permanent.dist);

// // to trasvers object 

// for(let key in Ank.address.permanent){
//     console.log(Ank.address.permanent[key])
// }







class person {
    constructor(name, age , ...address){
        this.name = name 
        this.age = age 
        this.address = new Address(...address);
    }
}

class Address {

    constructor(street,city,country){
        this.street = street
        this.city = city
        this.country = country
    }
}


const person1 = new person("spongbob" , 32 , "123 sarojani" , "Delhi" , "Abc")
const person2 = new person("patrik" , 25 , "123 xyz" , "mn" , "dreamLand")


console.log(person1.name);
console.log((person1.address));
