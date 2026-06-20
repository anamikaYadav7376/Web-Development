const express = require("express");
const app = express();
// we can directy require only json file when we take another type of file we need to read file
//  by fs module as it read file
const fs = require("fs")

const content = fs.readFileSync("file.txt","utf-8")
console.log(content);


// const data = require("./MOCK_DATA.json")

//  for every request
app.use((req,res,next)=>{
    console.log("middleware 1 ... user trying to login")
    next();
})

app.use((req,res,next)=>{
    console.log(req.url);
    console.log(req.ip);
    let auth = true ;
    if(auth){
        next()
    }
    else{
        res.send("something went wrong....")
        
    }
    
})

// http://192.168.0.112:3000  // to send sir request

app.get("/Ank",(req,res)=>{
    console.log(req.url);
    console.log(req.ip);
    // res.send('Home page....')
    res.send(content);
    
})

app.get("/payment",(req,res)=>{
    res.send("payment page....")
})


app.listen(3000,()=>{
    console.log(`Server is running on port 3000`);
})