const db = require('./Utils/db');
const userRoutes = require('./Routes/userRoutes');
const path = require('path');

const express = require('express');
const app = express();
const cors = require('cors');

app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));
app.use(cors());
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'Views','index.html'));
})
app.use('/users',userRoutes);


db.sync().then(()=>{
    app.listen(3000,()=>{
        console.log('Connected to server 3000');
    });
});