import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import logger from './middlewares/logger.js';
import notFound from './middlewares/notFound.js';

import todoRouter from './routes/todoRouter.js';

const app = express();
const PORT = process.env.PORT || 5001;

// app.use(cors());         // allows requests from all origins...
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());
app.use(express.urlencoded());

app.use(logger);                        // Logger Middleware
app.use("/api/todos", todoRouter);
app.use(notFound);                      // Error Middleware

mongoose.connect(process.env.MONGOOSE_URI).then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
}).catch(err => {
    console.log("Error while connecting to Mongoose:", err);
});