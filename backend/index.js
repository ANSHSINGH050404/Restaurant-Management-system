import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import createUsernameRouter from "./routes/user_route.js"; // or whatever you named your router file
import connectDB from "./config/db.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/create", createUsernameRouter);

app.listen(port, () => {
    connectDB();
    console.log(`Server is listening on port ${port}`);
});