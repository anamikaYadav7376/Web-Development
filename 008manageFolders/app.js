const express = require("express")
const connectDB = require("./config/db")
const app = express()

const princeRoute = require("./routes/princeRoute")

const auth = require("./middleware/auth")

app.listen(3000 , ()=>{
    app.listen("server is running at 3000")
})