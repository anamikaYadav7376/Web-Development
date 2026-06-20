// constructor = special method to defining the properties and method of an object

function Car(make,model,year,color) {
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
}

let car1 = new Car("Ford","Mustang",2026,"red")
let car2 = new Car("chevrolet","Carmo", 2025,"Black")

console.log(car1.make);
console.log(car2.make);
