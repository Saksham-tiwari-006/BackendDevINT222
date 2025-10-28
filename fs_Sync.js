const fs=require('fs');
const filePath='./sample.txt';
console.log('Starting file operations...');
const writefileSync=fs.writeFileSync(filePath,'Hello, this is a sample text file created using fs module in Node.js.');
console.log(writefileSync);
// read file synchronously
const readfile=fs.readFileSync(filePath,'utf-8');
console.log(readfile);

//update ther file
const appendfile=fs.appendFileSync(filePath,'\nThis text is appended to the existing file.');
console.log('File updated successfully.');
//renamefunction 
const renamefile=fs.renameSync(filePath,'./renamedSample.txt');
console.log('File renamed successfully.');

//delete file
//const deletefile=fs.unlinkSync('./renamedSample.txt');
//console.log('File deleted successfully.');


