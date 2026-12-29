require('dotenv').config();
const app = require('./app');

const connectDB =require('./src/config/db');

const PORT = process.env.PORT || 5005;

const startServer = async() =>{
  try {
    await connectDB();
    app.listen(
      PORT,
      "0.0.0.0",
      ()=>{
        console.log(`Server is running at port ${PORT}`);
      }
    )
  } catch (error) {
    console.error("Failed to start Server!",error);
    process.exit(1);
  }
}

startServer();

// setting the .env variable from terminale like 
// $env:PORT=5090, this will set the port for running process.
