// inheritance = allow a new class to inherit properties and methods from a existing class ( parent -> child )
//  help with code reusability

class Animal {
    alive = true 

    eat(){
        console.log(`This ${this.name} is eating`); 
    }

    sleep(){
        console.log(`This ${this.name} is sleeping`); 
    }
}


class Rabbit extends Animal{
    name = "Rabbit"

    // this method only belong to this class

    run(){
        console.log(`this ${this.name} is running`);
        
    }
}

class Python extends Animal{
    name = "Python"

    slither(){
        console.log(`This ${this.name} is slithering`); 
    }
}

class Hawk extends Animal{
    name = "Hawk"

    fly(){
        console.log(`This ${this.name} is flying`);
    }
}

const rabbit = new Rabbit()
const python = new Python()
const hawk = new Hawk()

// rabbit.alive = true

console.log(rabbit.alive);

rabbit.eat()
rabbit.sleep()
rabbit.run()

python.eat()
python.sleep()
// python.run()    // error cuz run method belong to rabbit class only
python.slither()