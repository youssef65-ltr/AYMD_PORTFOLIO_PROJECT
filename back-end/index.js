import express, { json } from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from 'cors'



import {
    index,
    create,
    store,
    show,
    edit,
    update,
    destroy
} from './controllers/clientController.js';

import {login} from './controllers/authController.js'

dotenv.config();
const app = express();
const port = process.env.PORT || 5050

app.use(express.json());
app.use(express.static("public"));
app.use(cors({
   origin: "http://localhost:5173", // Vite
   credentials: true
}));

// connection to monogoDB :
mongoose.connect(`mongodb://127.0.0.1:27017/${process.env.DB_NAME}`);

const db = mongoose.connection;

db.on("error" , () => { console.log("connection failed !"); });
db.once("open" , () => { console.log("connection successed"); });

app.get("/" , (req,res) => {
    res.send( "<h1>hello world</h1>" );
})

//  ======================================
//              client Routes         
//  ======================================


// GET all clients
app.get('/clients', index);

// POST store new client
app.post('/clients', store);

// GET one client
app.get('/clients/:id', show);

// PUT update client
app.put('/clients/:id', update);

// PATCH update client partially
app.patch('/clients/:id', update);

// DELETE client
app.delete('/clients/:id', destroy);


//  ======================================
//              auth Routes         
//  ======================================


app.post('/login' , login)

app.listen(port , () => {
    console.log("app is working on port : " , port);
})
