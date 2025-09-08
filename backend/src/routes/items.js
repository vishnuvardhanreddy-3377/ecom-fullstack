const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req,res)=>{
  const {title, description, price, category, image} = req.body;
  const [id] = await db('items').insert({title, description, price, category, image});
  res.json({id});
});

router.get('/', async (req,res)=>{
  let q = db('items');
  const {q:search, minPrice, maxPrice, category, sort, page=1, limit=12} = req.query;
  if(search) q = q.where('title','like',`%${search}%`);
  if(category) q = q.where({category});
  if(minPrice) q = q.where('price','>=', Number(minPrice));
  if(maxPrice) q = q.where('price','<=', Number(maxPrice));
  if(sort === 'price_asc') q = q.orderBy('price','asc');
  if(sort === 'price_desc') q = q.orderBy('price','desc');
  const offset = (Number(page)-1)*Number(limit);
  const items = await q.limit(Number(limit)).offset(offset);
  res.json({items});
});

router.get('/:id', async (req,res)=>{
  const item = await db('items').where({id:req.params.id}).first();
  if(!item) return res.status(404).json({error:'not found'});
  res.json({item});
});

router.put('/:id', async (req,res)=>{
  await db('items').where({id:req.params.id}).update(req.body);
  res.json({ok:true});
});

router.delete('/:id', async (req,res)=>{
  await db('items').where({id:req.params.id}).del();
  res.json({ok:true});
});

module.exports = router;
