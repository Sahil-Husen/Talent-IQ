import express from "express";
import dotenv from "dotenv";
dotenv.config();
import {ENV} from './src/lib/env.js'


const app = express();




const port = ENV.PORT;
app.get("/", (req, res) => {
    res.status(200).json({
      message: "Success from Server",
    });
  })
  .listen(port, () => {
    console.log(`Server is running on PORT : ${port}`);
  });
