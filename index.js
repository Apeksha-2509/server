import express from 'express';
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();
const app = express();

app.get("/",(req,res)=>{
    res.send("I'm Apeksha,welcome")
})

const PORT = process.env.PORT;
const MONGODB_URI = process.env.MONGODB_URI;

try{
    if(!MONGODB_URI)
    {
        throw new Error("MONGODB_URI is required");
    }

await mongoose.connect(MONGODB_URI, {serverSelectionTimeoutMS:10000});
console.log("mongoDB connected")
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});
}
catch (error){
    console.error("mangoDB startup failed :",error.message)
    process.exitCode = 1;
}

const studentSchema=mongoose.Schema({
    name:String,
    regnum:Number
})

const student = mongoose.model(
    "student",studentSchema);
    
student({
    "name":"Apeksha angolkar",
    "regnum":67

    }
)