import React, {useEffect, useState} from 'react';
import { getItems, addToCart, setAuthToken } from '../services/api';

export default function Items(){
  const [items,setItems]=useState([]);
  const [search,setSearch]=useState('');
  const [category,setCategory]=useState('');
  const [min,setMin]=useState(''); const [max,setMax]=useState('');

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token) setAuthToken(token);
    fetchItems();
  },[]);

  async function fetchItems(){
    const params = {};
    if(search) params.q = search;
    if(category) params.category = category;
    if(min) params.minPrice = min;
    if(max) params.maxPrice = max;
    const data = await getItems(params);
    setItems(data);
  }

  async function handleAdd(id){
    try{
      await addToCart(id,1);
      alert('Added to cart');
    }catch(err){ alert('Add failed — login first'); }
  }

  return (
    <div>
      <div className="card">
        <h3>Filters</h3>
        <input placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)} />
        <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
        <input placeholder="Min price" value={min} onChange={e=>setMin(e.target.value)} />
        <input placeholder="Max price" value={max} onChange={e=>setMax(e.target.value)} />
        <div style={{marginTop:8}}><button onClick={fetchItems}>Apply</button></div>
      </div>

      {items.map(it=> (
        <div className="card" key={it.id}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div>
              <h4>{it.title}</h4>
              <div>{it.description}</div>
              <div>Category: {it.category}</div>
            </div>
            <div>
              <div style={{fontWeight:'bold'}}>${it.price}</div>
              <div style={{marginTop:8}}><button onClick={()=>handleAdd(it.id)}>Add to cart</button></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
