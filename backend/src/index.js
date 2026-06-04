import express from 'express'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors'

import authRoutes from './routes/auth.route.js'
import messageRoutes from './routes/message.route.js'
import { connectDB } from './lib/db.js';
import { app, server } from './lib/socket.js'

dotenv.config();
// const app = express()

const PORT = process.env.PORT || 8080;

app.use(cors({
    origin : 'http://localhost:5173',
    credentials : true
}))
app.use(express.json({limit : '1mb'}));
app.use(cookieParser());

app.use('/api/auth', authRoutes)
app.use('/api/message', messageRoutes)

app.get('/', (req, res) => {
    res.send('Welcome to Chatty API');
})

server.listen(PORT, ()=>{
    connectDB();
    console.log(`Server started on port ${PORT}.`);
})

