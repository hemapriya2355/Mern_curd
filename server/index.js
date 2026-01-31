// Import the libraries - express - mongoose - cors

const express = require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const PORT= 5000;

//Create Express Server

const app=express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// Create a Model

const Person = mongoose.model("Person",{name:String,age:Number},"person");

// Read all the peoples
app.get("/",async(req,res)=>{
    const people=await Person.find();
    res.json(people);
})
//Add new peoples
app.post("/",async(req,res)=>{
    const newPerson = await Person.create(req.body);
    res.json(newPerson);
})
app.put("/:id",async(req,res)=>{
    const updated=await Person.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new:true
        }
    );
    res.json(updated);
});

//Delete People
app.delete("/:id",async(req,res) => {
    await Person.findByIdAndDelete(req.params.id);
    res.json({message : "Person Deleted"});

});

//Connection
app.listen(PORT,()=>{
    console.log("Server is running on http://localhost:5000")
})