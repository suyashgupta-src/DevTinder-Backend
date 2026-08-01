const express = require("express");//referencing to the express folder of the node module

const app = express();// creating the new express js application(instance) bt calling the express function

// request handler function
app.use("/test", (req,res) => {
    res.send("Hello from the server !")

});

app.use("/hello", (req,res) => {
    res.send("Hello hello hello !")

});

app.use("/", (req,res) => {
    res.send("Meow from the dashboard !")

});


app.listen(7777,()=> {
    console.log("Server is succesfully listening on the port 7777..");
});//setting up ports for the listening the requests to the server