// rest operator = (...rest) allow a function work with an variable number of argument by building then into an array

// spread = expands an array into seperate elements
// rest = bundles seperated elements into an array

function openFridge(...foods){
    console.log(...foods);
}


const food1 = "Pizza"
const food2 = "Humburger"
const food3 = "Hotdog"
const food4 = "Sushi"
const food5 = "Ramen"
const food6 = "Momos"
const food7 = "Golgappa"


openFridge(food1,food2,food3,food4,food5,food6,food7);
