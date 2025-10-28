

var mC=require("mongodb").MongoClient;
var con=mC.connect("mongodb://127.0.0.1:27017").then((clientObj)=>{
    var dw=clientObj.db("videosdb");
    var data1={
        "Name":"Tharun",
        "ID":509,
        "User_ID":"urs_enemy",
        "Passcode":1234,
        "Status":"Active"
    }
    var data2={
        "Name":"Nani",
        "ID":509,
        "User_ID":"unique_user12_4",
        "Passcode":4321,
        "Status":"Inactive"
    }
    dw.collection("tblAdmin").insertMany([data1]).then(()=>{
        console.log("Data inserted successfully");
    }).catch((error)=>{
        console.log(error);
    }).catch((error)=>{
        console.log(error);
    })
})