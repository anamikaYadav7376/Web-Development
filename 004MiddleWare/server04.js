const express = require("express")
const app = express()
let port = 3000;

const fs = require("fs")

app.use(express.static("public")) 
app.use(express.json()) // parse json data
app.use(express.urlencoded({extended:true})) // parses HTML form data.

app.use((req,res,next)=>{

    // ? to write query parameter in link
    console.log("Query : ",req.params);
    console.log("Query : ",req.query);
    console.log("Query : ",req.ip);
    console.log("Query : ",req.url);

    next();
})

app.use("/user/:userID/books/:68/",(req,res)=>{

    // (:) to write dynamic data = params

    console.log("Query : ",req.params);
    
    res.send("sended...")
})

app.get('/about',(req,res)=>{
    res.send("Home route page");
})


app.post("/register",(req,res)=>{
    console.log(req.body);
    // write to append in file
    // fs.appendFileSync( "data.json" , JSON.stringify(req.body) + "\n", "utf-8" )  

    res.send("registration completed .... ")
    
})


app.listen(port,()=>{
    console.log(`server is running at port ${port}`);
})

// 133