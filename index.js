const express = require("express");
const mongoose = require("mongoose");
const Product = require('./models/product.model.js');
const productRoute = require('./routes/product.route.js')
const app = express();
const PORT = 3000;
//Middleware SetUp
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  //call-back function
  res.send(
    "Response to the user from the server (Hello from Node API) updated sucessfully"
  );
});


mongoose
  .connect(
    "mongodb+srv://admin:pass123@backenddb.ptuy914.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to database!");
    app.listen(PORT, () => {
      //listening what we are doing
      console.log("server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("COnnection failed!");
  });
