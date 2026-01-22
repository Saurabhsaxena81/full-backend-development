const express = require("express");

const app = express();

const mongoose = require("mongoose");

// this is promise
mongoose
  .connect("mongodb://localhost:27017/BD1")
  .then(() => {
    console.log("Connection successful");
  })
  .catch((error) => {
    console.log(`Received an error ${error}`);
  });
const port = 3000;

// adding middlewares
app.use(express.json());

//get method

app.listen(port, () => {
  console.log("App Started");
});
