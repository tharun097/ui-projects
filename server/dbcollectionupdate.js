var mC=require("mongodb").MongoClient;
mC.connect("mongodb://127.0.0.1:27017").then((clientObj)=>{
    var data=clientObj.db("videosdb");
    data.collection("tblAdmin").updateMany({Passcode:1234},{$set:{Name:"B.Tharun Kumar Reddy"}}).then(()=>{
        console.log("Record updated successfully..!");
    }).catch((err)=>{
        console.log(err);
    })
}).catch((error)=>{
    console.log(error);
})