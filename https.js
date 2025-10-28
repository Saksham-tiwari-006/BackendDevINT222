//import module-- creating "hello world" HTTPS Server
const https = require("https");

const server=https.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"text/plain"});
    res.write("Hello World from HTTPS server");
    res.end();
});
//find the factorial of a number in server
function factorial(n){
    if(n===0 || n===1){ 
        return 1;
    }else{  
        return n*factorial(n-1);
    }
}   
console.log("Factorial of 5 is: "+factorial(5));


//server listening on port 3000
server.listen(3000,()=>{
    console.log("HTTPS server is listening on port 3000");
}); 
