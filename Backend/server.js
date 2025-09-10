const dotenv = require('dotenv');
dotenv.config();

const expresss = require('express');
const app = expresss()

const connectDB = require("./config/db")
connectDB();

app.use(expresss.json());

app.get('/', (req,res) => {
    res.send("Ecommerece Project")
})

app.use("/api/auth", userRoutes);


app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running at 3000");
})