// static = keyword that define properties and methods that belong to a class itself rather than the object created from class
// (class own anything static , not the object)

class Mathtil{

    static PI = 3.14159;

    static getDiameter(radius){
        return radius*2;
    }
}

// When you create objects (instances) from a class, they do not inherit or copy the static members.
// Instead, you call static features directly from the class constructor

console.log(Mathtil.PI);
console.log(Mathtil.getDiameter(10));


class user {

    static count = 0;

    constructor (username){
        this.username = username
        user.count++;
    }

    sayHello(){
        console.log(`Hello, my name is ${this.username}`);   
    }

    static userCount(){
        console.log(`There are ${user.count} users are online`); 
    }
}

const user1 = new user("spongbob")

console.log(user1.username);
console.log(user1.count);   // undefine = count do not belong to object, it belong to class

// to log it , we need to give class name 

console.log(user.count);  // 1

const user2 = new user("Patrik")

console.log(user2.username);  
console.log(user.count);  // 2



user1.sayHello()
user2.sayHello()

user.userCount()

