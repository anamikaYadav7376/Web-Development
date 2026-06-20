// super = keyword is used in classes to call the constructor or acess the properties and methods of a parent (superclass)
//  this = this class 
// super = the parent

class Animal {
    constructor(name,age){
        this.name=name
        this.age=age
    }

    move(speed){
        console.log(`This ${this.name} moves at speed ${speed} mph`);
    }
}

// when all the child have any common properties we can write in parent constuctor so we dont need to write all time



class Rabbit extends Animal{
   
    constructor(name,age,runspeed){
        super(name,age)
        // this.name=name
        // this.age=age
        this.runspeed=runspeed;
    }

    run(){
        console.log(`This ${this.name} can run`);

        // to inherit parent method 
        super.move(this.runspeed)
    }
}

class Python extends Animal{
    
    constructor(name,age,slitherspeed){
        super(name,age)
        // this.name=name
        // this.age=age
        this.slitherspeed=slitherspeed
    }
    slither(){
        console.log(`This ${this.name} can slither`);
        super.move(this.slitherspeed)
    }
}

class Hawk extends Animal{
    constructor(name,age,flyspeed){
        super(name,age);
        // this.name=name
        // this.age=age
        this.flyspeed=flyspeed
    }
    fly(){
        console.log(`This ${this.name} can fly`);
        super.move(this.flyspeed)
    }
}

const rabbit =new Rabbit("Bunny",3,73)
const python =new Python("babyPython",1,50)
const hawk = new Hawk ("old hawk",7,75)

console.log(rabbit.name);
console.log(rabbit.age);
console.log(rabbit.runspeed);

hawk.fly()
