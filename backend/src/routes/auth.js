const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'replace_this_secret';

router.post('/signup', async (req, res)=>{
  const {name, email, password} = req.body;
  if(!email || !password) return res.status(400).json({error:'missing fields'});
  const existing = await db('users').where({email}).first();
  if(existing) return res.status(400).json({error:'email taken'});
  const hash = await bcrypt.hash(password, 10);
  const [id] = await db('users').insert({name, email, password_hash: hash});
  const token = jwt.sign({id}, JWT_SECRET, {expiresIn:'7d'});
  res.json({token});
});

router.post('/login', async (req,res)=>{
  const {email, password} = req.body;
  const user = await db('users').where({email}).first();
  if(!user) return res.status(401).json({error:'invalid'});
  const ok = await bcrypt.compare(password, user.password_hash);
  if(!ok) return res.status(401).json({error:'invalid'});
  const token = jwt.sign({id:user.id}, JWT_SECRET, {expiresIn:'7d'});
  res.json({token});
});

module.exports = router;
