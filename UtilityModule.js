//utility module 
const { Readable } = require("stream");
var util=require("util")
var str=`mu name is %s and id is %d.`;
var frmstr=util.format(str,"saksham",22);
console.log(frmstr);

console.log(Array.isArray([]));
console.log(Array.isArray({name:"saksham"}));
console.log(util.isDate(new Date()));
console.log(util.isDate("2024-06-01"));

//Stream Module-- type
//Readable, writeable, Duplex, transform 
const fs=reqiure("fs");
const read=fs.createReadStream("./sample.txt",{encoding:"utf-8"});
read.on("data",(chunk)=>{
    console.log("----new chunk----");
    console.log(chunk);
});

