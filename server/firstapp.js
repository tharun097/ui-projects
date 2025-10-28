var exp=require("express");

var app=exp();

app.get("/",(request,response)=>{
    response.send("Welcome to API");
})

app.get("/products",(req,res)=>{
    res.send([{Name:"TV", Price:5600.44},{Name:"Mobile", Price:12000}]);
});

app.listen("6600");
console.log("Server Started:http://127.0.0.1:6600");

