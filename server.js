const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/passwordDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/", require("./routes/auth"));

app.listen(5000, ()=>{
    console.log("Server running on port 5000");
});