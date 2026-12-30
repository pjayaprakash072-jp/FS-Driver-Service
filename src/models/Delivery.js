const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema(
  {
    orderId:{
      type:String,
      required:true,
      unique:true
    },
    outletId:String,
    driverId:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"Driver",
      default:null
    },
    PickedAddress:String,
    deliveryAddress:String,
    status:{
      type:String,
      enum:[
        "PENDING",
        "ASSIGNED",
        "PICKED_UP",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "CANCELLED"
      ],
      default:"PENDING"
    }
  },
  {
    timestamps:true
  }
)

module.exports = mongoose.model("Delivery",deliverySchema);