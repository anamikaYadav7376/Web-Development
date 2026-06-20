const express = require("express")
const mongoose =require("mongoose");

const app = express()

app.set("view engine", "ejs")

mongoose.connect("mongodb://127.0.0.1:27017/hi-tech")
.then(()=>console.log("DB connected"))
.catch(err =>{console.log(err)})

// schema of student

const studentSchema = new mongoose.Schema({
    name : String,
    age : Number,
    course : String
})

// model

const Student = mongoose.model("Student",studentSchema)


// it will ame new collection
const children = mongoose.model("children",studentSchema)

let x = 90
console.log(x);


app.get("/",async(req,res)=>{

    let allStudent = await Student.find(); // async task
    console.log(allStudent);
    

    // res.send("Home page")

    let obj = {
        "name" : "Ank",
        "age" : 19
    }
    // res.send(obj)
    // res.send(allStudent)
    let adults = allStudent.filter((element) => {
        return element.age >= 18;
    });

    res.render("students", { allStudent: adults });

})

app.listen(3000,()=>{
    console.log('server is running at 3000');
})


// exististing data which is in datadase we are showing to client