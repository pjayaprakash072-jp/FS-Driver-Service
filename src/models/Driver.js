const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema(
  {
    name:String,
    email:{
      type:String,
      required:true
    },
    password:String,
    phone:String,
    status:{
      type:String,
      enum:["ONLINE","OFFLINE","BUSY"],
      default:"OFFLINE"
    },
    currentLocation:{
      latitude: Number,
      longitude: Number
    }
  },
  {
    timestamps:true
  }
)

module.exports = mongoose.model("Driver",driverSchema);