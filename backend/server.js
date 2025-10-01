import express from 'express';
import cors from    "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from './routes/posts.routes.js';


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// app.get("/", (req, res)=>{
//     res.send("API is running....");
// });

app.use(postRoutes);


const start = async ()=>{
    const connectDB = await mongoose.connect(process.env.MONGODB_URL);
    if(connectDB){
        console.log("Database connected");
    }

    app.listen(9090, ()=>{
        console.log(`Server is running on port 9090`)
    })
   

}

start();