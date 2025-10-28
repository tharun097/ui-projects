var fs=require("fs");

console.log("---READ operation Started---");

var file=fs.readFileSync("../data/help.txt");
console.log(file.toString());

console.log("---READ operation Ended");