var ex=require("express");
var mC=require("mongodb").MongoClient;

var conStr="mongodb://127.0.0.1:27017";

var app=ex();

app.get("/",(req,res)=>{
    res.send(`
        <h1>Home</h1>
        <p>Hi,Tharun....</p>
        <dl>
        <dd><a href="/products">Products</a></dd>
        <dd><a href="/users">Users</a></dd>
        <dd><a href="/admin">Admininstrator</a></dd>
        </dl>
    `)
});

app.get("/products",(req,res)=>{
    
        mC.connect(conStr).then((clientObj)=>{
            var database=clientObj.db("videosdb");
            database.collection("tblProducts").find({}).toArray().then((docs)=>{
                res.send(docs);
                res.end();
            }).catch((err)=>{
                res.send(err);
                res.end();
            })
        })
   
});

app.get("/products/:id/:name/:price",(req,res)=>{
    res.send(`
        <h2>Product Details</h2>
        <dl>
        <dt>Product ID</dt>
        <dd>${req.params.id}</dd>
        <dt>Product Name</dt>
        <dd>${req.params.name}</dd>
        <dt>Product Price</dt>
        <dd>${req.params.price}</dd>
        </dt>

    `);
})

app.get("/admin",(req,res)=>{
    
        mC.connect(conStr).then((clientObj)=>{
            var database=clientObj.db("videosdb");
            database.collection("tblAdmin").find({}).toArray().then((docs)=>{
                res.send(docs);
                res.end();
            })
        })
});

app.get("/users",(req,res)=>{
    
        mC.connect(conStr).then((clientObj)=>{
            var database=clientObj.db("videosdb");
            database.collection("tblUsers").find({}).toArray().then((docs)=>{
                res.send(docs);
                res.end();
            })
        })
});

app.get("*",(req,res)=>{
    res.send(`<h4>Error code:404</h4><code>Your requested page not found</code>`);
})

app.listen(6400);
console.log(`Server Started:http://127.0.0.1:6400`);