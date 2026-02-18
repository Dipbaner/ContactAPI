import express from 'express';

import { config } from 'dotenv';
import { contactRoutes } from './routes/contactRoutes.js';

import { userRoutes } from './routes/userRoutes.js';

import mongoose from 'mongoose';

import dns from 'dns';

import bodyParser from 'body-parser';

dns.setServers(["8.8.8.8", "8.8.4.4"]);

config({ path : ".env"});
const app = express();

app.use(express.urlencoded({ extended: true }))
const port = process.env.PORT || 3500;

app.use(bodyParser.json());



mongoose.connect(process.env.MONGO_URL , 
    {dbName: "Contactdb"}   
).then(() => {
    console.log("Database connected");
}).catch((err) => {
    console.log(err.message);
});



app.use('/api/contact', contactRoutes);

app.use('/api/User', userRoutes);

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});