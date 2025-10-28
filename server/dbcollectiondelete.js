var mC=require("mongodb").MongoClient;
var connection="mongodb://127.0.0.1:27017";
mC.connect(connection).then((clientObj)=>{
    var data=clientObj.db("videosdb");
    data.collection("tblAdmin").deleteOne({Name:"Nani"}).then(()=>{
        console.log("Data deleted successfully..!");
    }).catch((err)=>{
        console.log(err);
    })
})