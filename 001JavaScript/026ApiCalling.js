// online free data 
// api calling --> fetch --> to send request to server

async function getPosts(){
    let respose = await fetch("https://jsonplaceholder.typicode.com/posts") // after await everything (fetch) is a promise
    console.log(respose);

    // const data = respose.json()   // do know how much time it will take
    const data =await respose.json()    // if we are not using await use .then .catch
    console.log(data);
    
}
getPosts()

// fetch("https://jsonplaceholder.typicode.com/posts").then((respose)=>{
//     respose.json().then((data)=>{
//         console.log(data);
        
//     })
// })
