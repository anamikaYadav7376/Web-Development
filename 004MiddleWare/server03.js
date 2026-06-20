// 
const express = require("express")
const app = express()
const port = 3000

const fs = require("fs")

app.use(express.json())

app.get("/",(req,res)=>{
    console.log("hi");

    res.send("Home page...")
    
})

app.post("/",(req,res)=>{

    console.log(req.body);

    // client data in q.body

    // to convert data in json we have middleware

    // we can not append json file directly in anyfile , it have to convert in string

    fs.appendFileSync( "data.json" , JSON.stringify(req.body) + "\n" , req.ip ,"\n", "utf-8" )  

    res.send("data send successfully....")

})

app.listen(port,()=>{
    console.log(`server is running at ${port}`);
})

// 192.168.0.133:3000
