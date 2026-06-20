
// // How to accept user input

// // 1. Easy way - window prompt
// let username;
// username = window.prompt("What's your username??")
// console.log(username);


// 2. PROFESSIONAL WAY - HTLM text box 

let Username;

document.getElementById("accept").onclick = function(){
    Username = document.getElementById("Mytext").value;
    // console.log(Username);
    document.getElementById("user").textContent = `Hello ${Username}`
}