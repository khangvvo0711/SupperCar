import express from 'express';
import dotenv from 'dotenv';
import initWebRoute from './src/routes/webRoute.js';
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';
import cors from 'cors';
import cookieParser from 'cookie-parser'

// import connectMongoDB from './src/configs/mongodb.js';

// Lấy đường dẫn của tệp hiện tại
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

const app = express();
dotenv.config();

const port = process.env.PORT;

app.use(cors({
    origin: 'http://localhost:5173', 
    optionsSuccessStatus: 200,
    credentials: true 
}));


app.use(bodyParser.urlencoded({limit: "100mb", extended: true }))
app.use(bodyParser.json({ limit: "100mb" }))
app.use(cookieParser())


// await connectMongoDB();

initWebRoute(app);



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});