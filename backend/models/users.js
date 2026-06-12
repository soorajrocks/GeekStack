const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName:{
      type:String,
      default:"",
      trim:true
    },
    lastName:{
      type:String,
      default:"",
      trim:true
    },
    bio:{
      type:String,
      default:"",
      
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);