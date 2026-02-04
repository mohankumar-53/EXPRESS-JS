import express from 'express';
import userRouter from "./routes/users.mjs";
import cookieParser from 'cookie-parser';
import session from 'express-session';

const app = express();
app.use(express.json());
app.use(cookieParser("nammathaan"));
app.use(
    session({
        secret: "secret da",
        saveUninitialized: false,
        resave: false,
        cookie: {
            maxAge: 60000*60
        }
    }));
app.use(userRouter);

const PORT = 3500

app.get("/", (req, res) => {
    res.cookie("user", "Admin", { maxAge: 60000 * 60, signed: true })
    res.send("Root");
})

app.listen(PORT, () => {
    console.log(`App is Running on Port ${PORT}`)
})