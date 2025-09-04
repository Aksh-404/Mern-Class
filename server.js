const express=require("express");
const app=express();
const PORT=5000;
//middleware to parse json
app.use(express.json());
//routes
app.get("/",(req,res)=>{
    res.send("Hello,Express is working!");
});
app.get("/about",(req,res)=>{
    res.json({message:"This is Express.js backend"});
});
//start server
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});