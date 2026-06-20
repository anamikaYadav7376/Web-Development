// getter = special method that akes a property readable
// setter = special method that use a property writable

//  validate and modify  value when reading/writinga property

class Ractangle {

    constructor(width, height){
        this.width= width;
        this.height= height;
    }

    set width(newWidth){
        if(newWidth > 0){

            // ._ = private proverty = this tell that this not should be touched
            this._width = newWidth;
        }else{
            console.error("Width must be a positive number")
        }
    }
    
    set height(newHeight){
        if(newHeight > 0){
            this._height = newHeight;
        }else{
            console.error("Height must be a positive number")
        }
    }
    //  we will still get undefine even when we do positive number that where comes getters

    // with getter we can preserv the initial values

    get width(){
        // return this._width;
        return this._width.toFixed(1);
    }

    get height(){
        return this._height.toFixed(1);
    }

    // with getter we can even write properties that do not exist in constructor
    get area(){
        return (this._width * this._height).toFixed(1);
    }
}

// let rectangle = new Ractangle(-10000, "Pizza")  // error as this is not a valid number
let rectangle = new Ractangle(3,7)

// these not a valid number
console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.area);
// we need to make these values valid integer thats when getter and setter comes