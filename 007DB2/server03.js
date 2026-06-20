const express = require("express")
const mongoose = require("mongoose");
const app = express()


app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}))


mongoose.connect("mongodb://127.0.0.1:27017/hi-tech")
.then(()=>console.log("DB connected"))
.catch(err =>{console.log(err)})

const studentSchema = new mongoose.Schema({
    name : {
        type : String,
        minlength : 3,
        required : true
    },
    age : {
        type : Number,
        min : 18,
        required : false
    },
    course : String,
    email : {
        type : String,
        unique : true
    }
})


const Student = mongoose.model("Student",studentSchema)

// render 
app.get("/",(req,res)=>{
    res.render("Home.ejs")
})

// we need id to delete 
app.get("/delete/:userid",async(req,res)=>{
    console.log(req.params.userid);

    let data = await Student.findByIdAndDelete(req.params.userid)
    console.log(data);
    
    // res.send("student data deleted")
    res.redirect("/getdata")
})

app.get("/edit/:userid",async(req,res)=>{
    console.log(req.params.userid);

    let data = await Student.findById(req.params.userid)
    console.log(data);
    res.render("edit.ejs",{data})
})

app.post("/update/:userid",async(req,res)=>{
    console.log(req.params.userid);

    let data = await Student.findByIdAndUpdate(req.params.userid , req.body , {new : true})
    console.log(data);
    // res.render("edit.ejs",{data})
    res.redirect("/getdata")
})



app.get("/getdata",async(req,res)=>{

    let allStudent = await Student.find(); 
    console.log(allStudent);

    // allStudent = allStudent.filter((element) => {
    //     return element.age >= 18;
    // });

    res.render("students", { allStudent });

})

app.get("/insertData",(req,res)=>{
    res.render("form.ejs")
})


app.post("/createData",async(req,res)=>{
    try{
    console.log(req.body);
    let data = await Student.create(req.body)
    console.log(data);
    
    // res.send("data saved successfully")
    res.redirect("/getdata")

    }catch(error){
        res.send("Something went wrong")
    }
})



app.listen(3000,()=>{
    console.log('server is running at 3000');
})