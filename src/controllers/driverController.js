const Driver = require('../models/Driver');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const registerDriver = async (req,res)=>{
  try {
    const {
      name,
      email,
      password,
      phone
    } = req.body;

    if(!name || !email || !password){
      return res.status(400).json(
        {
          message:"Name, email, and password are required"
        }
      )
    }

    const isDriverExists = await Driver.findOne(
      {
        $or:[{email},{phone}]
      }
    )
    if(isDriverExists){
      return res.status(409).json(
        {
          message:"Driver already exists!"
        }
      )
    }

    const hashPassword = await bcrypt.hash(password,10);

    const driver = await Driver.create(
      {
        name,
        email,
        phone,
        password:hashPassword
      }
    );

    return res.status(201).json(
      {
        message:"Driver registered successfully!",
        driver:{
          id: driver._id,
          name: driver.name,
          email: driver.email,
          phone: driver.phone,
          status: driver.status
        }
      }
    )
  } catch (error) {
    console.error("Driver registration Failed : ",error);
    return res.status(500).json(
      {
        message:"Internal server error, Failed to register driver!",
        error: error.message
      }
    )
  }
}


const loginDriver = async (req,res) =>{
  try {
    const {
      phone, password
    } = req.body;
    
    if(!phone || !password){
      return res.status(400).json(
        {
          message:"Phone and Password are required!"
        }
      )
    }
    
    const driver = await Driver.findOne(
      {
        phone
      }
    );
    
    if(!driver){
      return res.status(400).json(
        {
          message:"Invalid phone or password!"
        }
      )
    }
    
    const isMatch = await bcrypt.compare(password, driver.password);
    
    if(!isMatch){
      return res.status(400).json(
        {
          message:"Invalid password!"
        }
      )
    }
    
    
    const token = jwt.sign(
      {
        id:driver._id,
        role:"DRIVER"
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    )
    return res.status(200).json(
      {
        message:"Driver login successful",
        token,
        driver:{
          id: driver._id,
          name: driver.name,
          email: driver.email,
          phone: driver.phone,
          status: driver.status
        }
      }
    )
  } catch (error) {
    console.error("Driver login Failed : ",error);
    return res.status(500).json(
      {
        message:"Internal server error, Failed to login driver!",
        error: error.message
      }
    )
  }
}

module.exports = {
  registerDriver,
  loginDriver
}