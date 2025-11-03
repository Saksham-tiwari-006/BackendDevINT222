//compress file usng createGzip() method
const zlib=require('zlib');
const fs=require("fs")
var gzip=zlib.createGzip()
var input=fs.createReadStream("file1.txt");
var output=fs.createWriteStream("comprefile1.txt.gz")
input.pipe(gzip).pipe(output)
// unzip or decompress the file
var unzip=zlib.createUnzip()
var input=fs.createReadStream("ciomprfile1.txt.gz")
input.pipe(gzip).pipe(output)
