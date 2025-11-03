const { error } = require('console');
const fs=require('fs');
// const path=require('path');
// const filename="test1.txt";
// const filepath=path.join(__dirname,filename);
// const readStream=fs.createReadStream(filepath,{encodeing:'utf-8',highWaterMark:16});


// const writable=fs.createWriteStream("output.txt");
// readStream.pipe(writable);
// error
// readStream.on('error',(err)=>{
//     console.log("Error occurred:",err.message);
// });
// writable.on("error",(err)=>{
//     console.log("Error occurred:",err.message);
// });

//transform stream
const sf=require('fs');
const {Transform}=require('stream');
const uppercase=new Transform({
    transform(chunk,encoding,callback){
        const upperChunk=chunk.toString().toUpperCase();
        callback(null,upperChunk);
    }
});
fs.createReadStream("test1.txt")
    .pipe(uppercase)
    .pipe(sf.createWriteStream("test2.txt"));
    console.log("Transformation complete!");