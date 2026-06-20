const express = require("express")
const app = express();
let port = 3000;

// CSR = client side rendering 
// only flow data 

// SSR = server side rendering = full form already made by us

// ejs = to create html, css, js automatically

app.set("view engine","ejs")

// file (data retract) then use or manuplate

let prince = {
    name : "prince mirai",
    age :29,
    college : "mirai"
}

//  we need to bind this file with view folder then send to brower


app.get("/",(req,res)=>{
    res.send("This is respose from server")
})

app.get("/user",(req,res)=>{
    // res.render("user")
    res.render("user",{prince})

})


app.listen(port,()=>{
    console.log(`server is running at server ${port}`);
})


// univercity things = reach out professors etc and mail them to participate in their programs

// toptal = give most package in dsa

// braintrust = third party to give you project to work with