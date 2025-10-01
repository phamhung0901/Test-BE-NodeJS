const mongoose = require("mongoose");
const connect = mongoose.connect("mongodb://localhost:27017/Login-tut");

//check database connection
connect.then(() => {
  console.log("Database connected successfully");
})
.catch(() => {
  console.error("Database connection be connect");
});

// Create a schema
const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
},
  password: { 
    type: String, 
    required: true }
});

//collection Part
const collection = new mongoose.model('users', userSchema);

module.exports = collection;
