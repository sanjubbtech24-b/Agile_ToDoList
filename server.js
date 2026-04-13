const express = require('express');
const morgan = require("morgan");
const dotenv = require("dotenv");
const colors = require("colors");
const cors = require('cors');
const connectDB = require('./config/db');

//env config
dotenv.config();

//DB CONNECTION
connectDB();

const app = express();
// middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

//routes
app.use('/api/v1/user', require("./routes/userRoute"));
app.use('/api/v1/test', require("./routes/testRouter"));
app.use('/api/v1/todo', require("./routes/todoRoute"));
app.use((req, res, next) => {
  console.log("REQ:", req.method, req.url);
  next();
});

//port
const PORT = process.env.PORT || 8080;
//listen
app.listen(PORT,() => {
    console.log(`Node Server running on ${process.env.DEV_MODE} mode on Port no ${PORT}`.bgMagenta.white);
});