const express = require('express');
const bcrypt = require('bcrypt');
const User = require('./config');
const collection = require('./config');

const app = express();
//convert the data to json
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.set('view engine', 'ejs');
app.use(express.static("public"));

app.get('/', (req, res) => {
  res.render('login');
});

app.get('/signup', (req, res) => {
  res.render('signup');
});

// SignUp User
app.post('/signup', async (req, res) => {
  try {
    const data = {
      name: req.body.username,
      password: req.body.password
    };

    //check if the user already exists in the database
    const existingUser = await collection.findOne({ name: data.name });
    if (existingUser) {
      return res.send('User already exists. Please choose a different username.');
    }
    else {
      //hash the password using brcypt
      const saltRounds = 10; //Number of salt round for bcrypt
      const hashedPassword = await bcrypt.hash(data.password, saltRounds);
      
      data.password = hashedPassword; //Replace the hash password with original password
    }
    const userdata = await collection.insertMany(data);
    console.log(userdata);
  } catch (err) {
    console.error(err);
  }
});

//Login User
app.post('/login', async (req, res) => {
  try {
    const check = await collection.findOne({ name: req.body.username });
    if (!check) {
      return res.send("User name not found");
    }

    const isPasswordMatch = await bcrypt.compare(req.body.password, check.password);
    if (isPasswordMatch) {
      return res.render('home');
    } else {
      return res.send('Wrong password');
    }
  } catch (err) {
    console.error(err);
    res.send("Server error. Please try again.");
  } 
});


const port = 5000;
app.listen(port, () => {
  console.log(`Server is running on Port: ${port}`);
});