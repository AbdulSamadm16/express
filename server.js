import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv"
import employeesRoute from "./routes/employeesRoute.js";


dotenv.config();

const PORT = process.env.PORT || 3000;



const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}));
app.use("/",employeesRoute)

mongoose
.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB connected"))
.catch((err)=> console.log(err))

app.listen(PORT, ()=> 
    console.log(`sever running on http://localhost:${PORT}`)
);