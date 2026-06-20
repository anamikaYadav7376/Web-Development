// 
const express = require("express")
const app = express()
const port = 3000
let i =0

const fs = require("fs")

app.use("/public", express.static("public"));  // this will be server first
// to get another file from public 

app.use("/assets", express.static("assets"));
// to acsess = http://localhost:3000/assets/

app.use((req,res,next)=>{
    i++
    let data = `incoming requist detail = ${i}, ${req.url} timestamp = ${new Date()}\n`
    fs.appendFileSync("log.txt",data,"utf-8")
    next();

})

app.get("/",(req,res)=>{
    console.log("hi");

    res.send("Home page...")
    
})

app.listen(port,()=>{
    console.log(`server is running at ${port}`);
})

// static file = without authentication when we give any information / file to client
