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


app.get("/",(req,res)=>{
    res.render("Home.ejs")
})

app.get("/getdata",async(req,res)=>{

    let allStudent = await Student.find(); 
    console.log(allStudent);

    allStudent = allStudent.filter((element) => {
        return element.age >= 18;
    });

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
    
    res.send("data saved successfully")

    }catch(error){
        res.send("Something went wrong")
    }
})

app.get("/test", async(req,res)=>{
    // let data = await Student.find({name:"Ank"}); 
    // let data = await Student.findOne({name:"Ank"});  // first occurance
    // let data = await Student.updateMany({name :"Ank"},{name : "Ank Ydv"})
    // let data = await Student.updateOne({name :"Ank Ydv"},{name : "SISU"})

    // after update it will be update previous and if we run Ank again we will get empty string

    // DELETE

    // let data = await Student.deleteMany({name : "biraj"})
    // let data = await Student.deleteOne({name : "biraj"})

    // let data = await Student.deleteMany({
    //     age : {$lt : 18}
    // })

    let data = await Student.findByIdAndDelete(
        "6a2bea6b669dc8a06da06e21"
    )
    console.log(data);
    
    res.send("hi")
})

app.listen(3000,()=>{
    console.log('server is running at 3000');
})