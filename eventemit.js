// create file
const EventEmitter= require("events");//import emitter class
const emitter = new EventEmitter();// create emitter object

// define event and listener without arguments
// listener 1
emitter.on("messageLgged",()=>{
    console.log("listener called");
});

// listener 2
emitter.on("messageLogged",()=>{
    console.log("listener 2 called");
}
);

// Emit the event
emitter.emit("messageLogged");

// create event and listener with arguments
emitter.on("studets", (name, course) => {
    console.log(`student name is ${name} and course is ${course}`);     
});
emitter.emit("students","Amit","web development");

// single arguements as an object ----key value pair

emitter.on("greet",(arg)=>{
    console.log(`hello, my name is ${arg.name} and my age is ${arg.age}`);
});
emitter.emit("greet",{name:"Agarveer", age:22});

// handle events only once
emitter.once("onlyonce",()=>{
    console.log("I am a student of lpu");
});
emitter.emit("onlyonce");
emitter.emit("onlyonce");

