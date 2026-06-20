// method chaining = calling one method after another in one continuouse line of code

//       <--- no method chaining ---->

let username = window.prompt("Enter your username : ")

username = username.trim()  // remove whitespaces befor and after
let letter = username.charAt(0)

letter = letter.toUpperCase()

let extrasChar = username.slice(1)
extrasChar = extrasChar.toLocaleLowerCase()

username = letter + extrasChar

console.log(username);


//       <----- Method chaining ---->

username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLocaleLowerCase()


console.log(username);

