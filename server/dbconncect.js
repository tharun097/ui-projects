var mongoClient=require("mongodb").MongoClient;

var connect=mongoClient.connect("mongodb://127.0.0.1:27017").then((clientObj)=>{
    var database=clientObj.db("videosdb");
    database.collection("tblProducts").find({}).toArray().then((docs)=>{
        console.log(docs);
    }).catch((error)=>{
        console.log(error);
    })
}).catch((error)=>{
    console.log(error);
})