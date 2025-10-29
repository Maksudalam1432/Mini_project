import mongoose from "mongoose";

 const connectdb=async ()=>{
     try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("MONGODB connect succesfully ")
     } catch(error){
          console.log("connection failed")
     }

 }
    export default connectdb;


