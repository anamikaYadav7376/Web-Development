const express = require("express")
const app = express();

let student ={
    "name": "prince",
    "friend":"saif",
    "age":23,
    "gf":false
}

// view folder is must (do/cant not change)
app.set("view engine","ejs")

app.get("/",(req,res)=>{
    res.send("home page....")
})

app.listen(3000,()=>{
    console.log(`server is running on port 3000`);
    
})