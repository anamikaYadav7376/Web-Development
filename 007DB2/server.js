const express = require("express")
const mongoose =require("mongoose");

const app = express()

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}))

// datbase connection code

mongoose.connect("mongodb://127.0.0.1:27017/hi-tech")
.then(()=>console.log("DB connected"))
.catch(err =>{console.log(err)})

// schema of student = if we want to 
// .connect , .Schema , .model

// validation or constrant = to tell excatly how you want 
const studentSchema = new mongoose.Schema({
    // name : String,
    // age : Number,
    // course : String,
    // email : String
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

// model

const Student = mongoose.model("Student",studentSchema)


// it will create new collection with children name automaticatlly
// const children = mongoose.model("children",studentSchema)

app.get("/",async(req,res)=>{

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

// client data send data - > data Base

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

app.listen(3000,()=>{
    console.log('server is running at 3000');
})

// eventloop , bubbling 