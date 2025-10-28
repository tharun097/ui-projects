var fs=require("fs");

console.log("---READ operation Started---");
fs.readFile("../data/help.txt",(err,data)=>{
    if(!err){
        console.log(data.toString());
    }else{
        console.log(err.message);
    }
});
console.log("---READ operation Ended---");