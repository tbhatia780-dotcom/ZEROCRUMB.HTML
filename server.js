const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());



// Routes
const foodRoutes = require("./routes/foodRoutes");
const userRoutes = require("./routes/userRoutes");


// Route Connections
app.use("/api/food", foodRoutes);

app.use("/api/users", userRoutes);



// Test Route
app.get("/", (req, res) => {

    res.send("ZeroCrumb Backend Running");

});




// MongoDB Compass Connection

const MONGO_URI = "mongodb://127.0.0.1:27017/zerocrumb";


mongoose.connect(MONGO_URI)

.then(() => {

    console.log("Database connected");


    app.listen(5000, () => {

        console.log("Server running on port 5000");

    });


})


.catch((error) => {

    console.log("Database Error:", error.message);

});