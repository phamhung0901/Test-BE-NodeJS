const mongoose = require("mongoose");

//Take URI from local host
const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/Login-tut";

//connect to mongodb
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})

//check database connection
.then(() => {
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
