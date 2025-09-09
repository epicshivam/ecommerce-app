const dotenv = require('dotenv');
dotenv.config();

const expresss = require('express');
const app = expresss()

const connectDB = require("./config/db")
connectDB();

console.log(process.env.MONGO_DB_URI)

app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running at 3000");
})