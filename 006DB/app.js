const express = require("express")
const app = express();

let student ={
    "name": "prince",
    "friend":"saif",
    "age":23,
    "gf":false
}
let college = "mirai"

// view folder is must (do/cant not change)
app.set("view engine","ejs")

app.get("/",(req,res)=>{
    res.send("home page....")
})

app.get("/user",(req,res)=>{
    console.log("inside / user route");
    res.render("user",{student,college})
})


// params  = dynamic routing
// query parameter

app.get("/aktu/result/:year/:roll",(req,res)=>{
    console.log(req.params);
    // db searching start
    // result ayega
    res.send("failed")

})

app.get("/login",(req,res)=>{
    console.log(req.query);
    // query db me search hogi
    // result aayega
    // render hoga

    res.send("your data found and render.....")
    // http://localhost:3000/login?name=%22%22Sarita%22&what=Murgi
})

app.listen(3000,()=>{
    console.log(`server is running on port 3000`);
    
})