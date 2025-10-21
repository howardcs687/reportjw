const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
const dbConnect = require('./db');

dotenv.config();
app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

app.get('/api/health', (req,res)=>res.json({ok:true}));

module.exports = async (req,res)=>{
  try{
    await dbConnect(process.env.MONGO_URI);
    app(req,res);
  }catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
