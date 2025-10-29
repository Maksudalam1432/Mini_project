import mongoose from "mongoose";

const Userschema = new mongoose.Schema(
  {
  firstname:{
     type: String,
      required: true,
      trim: true,
   
  },
  lastname:{
     type: String,
      required: true,
      trim: true, 
   
  },

    username: {
      type: String,
      required: true,
      trim: true,
      
    },
    email: {
      type: String,
      required: true,
      trim: true,
        match: [/^[\w-\.]+@gmail\.com$/, "Email must be a valid Gmail address"],
    },
       password: {
      type: String,
      required: true,
      trim: true,
    },

  },
  { timestamps: true }
);

const User=mongoose.model("User",Userschema)
export default User;