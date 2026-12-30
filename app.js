const express = require('express');

const app = express();

app.use(express.json());

const driverRoutes = require("./src/routes/driverRoutes");

app.use("/driver",driverRoutes);

module.exports = app;