const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/userDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    age: Number,
    mobile: String,
    country: String,
    income: Number
});

const User = mongoose.model("User", userSchema);

app.post("/register", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send({ message: "Registered" });
});

app.post("/login", async (req, res) => {
    const user = await User.findOne({
        email: req.body.email,
        password: req.body.password
    });

    if (user) {
        res.send({ message: "Success" });
    } else {
        res.send({ message: "Invalid" });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));