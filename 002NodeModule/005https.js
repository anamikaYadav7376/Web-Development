const http = require("http")  // store all http package/ module
// console.log(http);

let server=http.createServer((req,res)=>{
    // this will print respose object which contain every detail of server
    // if will print req = it will print everything about user detail
    console.log(res);
    
    res.end("facebook page sent")
})

server.listen(3000)

