import express from 'express';
import userRouter from "./routes/users.mjs";

const app = express();
app.use(express.json());
app.use(userRouter);

const PORT = 3500

app.listen(PORT,()=>{
    console.log(`App is Running on Port ${PORT}`)
})