// class = ( ES6 feature ) provide a more structured and clear way to work with object compared to traditional constructor 
//  ex. static keywords, encapsulation, inheritance 

class Product {
    constructor(name,price){
        this.name = name,
        this.price = price
    }

    display (){
        console.log(`Product Name : ${this.name}`);
        console.log(`Price : $${this.price.toFixed(2)}`);
    }

    calculateTotal (salesTax){
        return this.price + ( this.price * salesTax)
    }
}

const salesTax = 0.05 

const product1 = new Product("shirt", 19.99)
const product2 = new Product("pants", 21.99)
const product3 = new Product("shoe", 100.00)

console.log(product3);

product1.display()

const total = product3.calculateTotal(salesTax)
console.log(`Total price (with Tax) : $${total.toFixed(2)}`);
