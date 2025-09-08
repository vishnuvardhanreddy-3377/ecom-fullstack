const express = require('express');
const router = express.Router();
const db = require('../db');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'replace_this_secret';

async function auth(req,res,next){
  const header = req.headers.authorization;
  if(!header) return res.status(401).json({error:'no token'});
  const token = header.replace('Bearer ','');
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.id;
    next();
  }catch(e){ return res.status(401).json({error:'invalid token'}) }
}

async function getCartId(userId){
  let cart = await db('carts').where({user_id:userId}).first();
  if(!cart){
    const [id] = await db('carts').insert({user_id:userId});
    return id;
  }
  return cart.id;
}

router.get('/', auth, async (req,res)=>{
  const cartId = await getCartId(req.userId);
  const items = await db('cart_items')
    .where({cart_id:cartId})
    .join('items','cart_items.item_id','items.id')
    .select('cart_items.id as cart_item_id','items.*','cart_items.qty');
  res.json({items});
});

router.post('/add', auth, async (req,res)=>{
  const {item_id, qty=1} = req.body;
  const cartId = await getCartId(req.userId);
  const existing = await db('cart_items').where({cart_id:cartId, item_id}).first();
  if(existing){
    await db('cart_items').where({id:existing.id}).update({qty: existing.qty + qty});
  } else {
    await db('cart_items').insert({cart_id:cartId, item_id, qty});
  }
  res.json({ok:true});
});

router.post('/remove', auth, async (req,res)=>{
  const {cart_item_id} = req.body;
  await db('cart_items').where({id:cart_item_id}).del();
  res.json({ok:true});
});

module.exports = router;
