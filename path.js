const path=require("path")
console.log(__filename);
console.log(__dirname);
const pathfile=path.join("folder1","folder2","file.txt ");
console.log(pathfile);
const dirpath=path.dirname(__filename);
console.log(dirpath);
const basefile=path.basename(__filename);
console.log(basefile);
const extfile=path.extname(__filename);
console.log(extfile);
console.log({
    pathfile,
    dirpath,
    basefile,
    extfile
});
const os=require("os")
console.log("os plateform",os.platform());
console.log("os version",os.release());
console.log("os total memory",os.totalmem()/(1024*1024*1024));
console.log("os free memory",os.freemem()/(1024*1024*1024));
console.log("os hostname",os.hostname());
console.log("os uptime",os.uptime());

//user information
const user=os.userInfo();
console.log(`user name: ${user.username}`);
console.log(`user ID ${user.uid}`);
console.log(`group id ${user.gid}`);
console.log(`user home directory ${user.homedir}`);


