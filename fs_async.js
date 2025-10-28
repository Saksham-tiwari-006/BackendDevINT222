const fs=require('fs');
const Path=require('path');  
console.log('Starting file operations...');
// write file asynchronously
const filePath=Path.join(__dirname,'asyncSample.txt');
fs.writeFile(filePath,'Hello, this is a sample text file created using fs module in Node.js.','utf-8',(err)=>{
    if(err) console.error(err);
    else{
        console.log('File has been created written successfully.');
        
}
});
// read file asynchronously
fs.readFile(filePath,'utf-8',(err,data)=>{
    if(err) console.error(err);
    else{
        console.log('File read successfully.');
        console.log('File content:');
        console.log(data);
    }
});
// file update asynchronously
fs.appendFile(filePath,'\nThis text is appended to the existing file.','utf-8',(err)=>{
    if(err) console.error(err);
    else{
        console.log('File updated successfully.');
    }
});