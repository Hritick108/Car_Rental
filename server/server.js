import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import connectDB from './configs/db.js';
import userRouter from './routes/userRouter.js';
import ownerRouter from './routes/ownerRouter.js';
import bookingRouter from './routes/bookingRouter.js';



const PORT =process.env.PORT || 3000;
    
// creating a server using express
const app = express();

// connect database
connectDB()



//adding middleware 
app.use(cors());
app.use(express.json());

// request to the server
app.get('/',( req ,res )=>{
    res.send("Hii Welcome to the server");
})

//Request routing
app.use('/api/user',userRouter);
app.use('/api/owner',ownerRouter)
app.use('/api/bookings',bookingRouter)


app.listen(PORT,()=>{
    console.log(`Server running at the PORT http://localhost:${PORT}`);
})
