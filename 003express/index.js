// < npm init >
// < npm install express >


let express = require("express")

// console.log(express);

let app = express()
let port = 3000

// https - method = get , post ,put/patch , delete
// put/patch
//  put = to override all
// patch = a small peice update
//  (/) = routing


// when we open website then that send request to server and get methode will be executed and 
// it give response to server and it will render on chrome

app.get("/",(req,res)=>{
    console.log("Anime");
    res.send("this is respose and it will rendder on cleint side when request comes")
})

// control +c = to break or when we chnage in code and do not break it wiill still run previouse code
// to resolve this problem = Nodemon
app.get("/payment",(req,res)=>{
    console.log("serviceSide rendering..");
    res.send("put the ammount first")
    
})
// node + --watch + <filename>

app.get("/services",(req,res)=>{
    console.log("service on server side");
    res.send("client services page")
    
})

// Universal winld card

app.get("*",(res,req)=>{
    console.log("user not found")
    res.send("404 page is not fount")
})

app.listen(port,()=>{
    console.log(`server is starting at port ${port}`);
    
})
// middleware = to resolve control +c

//  to test api = post man