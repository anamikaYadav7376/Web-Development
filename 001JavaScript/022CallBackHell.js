// function upload(image, cb){
//     console.log("image is uploading");
//     setTimeout(()=>{
//         console.log("image is uploaded");
//         const imageURL ='sdjnmx ${image}'
//     }, 2500)
    
// }

// function upload(image, cb){
//     console.log("compressing");
//     setTimeout(()=>{
//         console.log("compressed");
//         const compressedURL ='sdjnmx ${image}'
//     }, 4000)
    
// }

// function upload(image, cb){
//     console.log("Dp uploading");
//     setTimeout(()=>{
//         console.log("image store in Db");
//     }, 5000)
    
// }




function PlaceOrder(productId,cb) {
    console.log("Placing order...");
    setTimeout(() => {
        let order = { id: productId, status: "placed" };
        cb(order,ShipOrder)
        
    }, 1000);
}

function ProcessPayment(order,cb) {
    console.log("Processing payment...");
    setTimeout(() => {
        order.status = "paid";
        order.transactionId = "TXN" + Date.now();
        cb(order)
        
    }, 2000);
}

function ShipOrder(order) {
    console.log("Shipping order...");
    setTimeout(() => {
        order.status = "shipped";
        order.trackingId = "TRACK" + Math.random().toString(36).substr(2, 9);
        console.log("DONE");
        
    }, 1500);
}

PlaceOrder(101, ProcessPayment)

// pass the required paramaeter in function and write the calling of functions such that it will run synchronously