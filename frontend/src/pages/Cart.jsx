import React, {useEffect, useState} from 'react';
import { getCart, removeFromCart, setAuthToken } from '../services/api';

export default function Cart(){
  const [items,setItems]=useState([]);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token) setAuthToken(token);
    fetchCart();
  },[]);

  async function fetchCart(){
    try{
      const data = await getCart();
      setItems(data);
    }catch(err){ setItems([]); }
  }

  async function handleRemove(cart_item_id){
    await removeFromCart(cart_item_id);
    fetchCart();
  }

  const total = items.reduce((s,it)=> s + (it.price * it.qty), 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {items.length===0 && <div className="card">Cart is empty</div>}
      {items.map(it=> (
        <div className="card" key={it.cart_item_id}>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <div>
              <h4>{it.title}</h4>
              <div>Qty: {it.qty}</div>
            </div>
            <div>
              <div style={{fontWeight:'bold'}}>${it.price}</div>
              <div style={{marginTop:8}}><button onClick={()=>handleRemove(it.cart_item_id)}>Remove</button></div>
            </div>
          </div>
        </div>
      ))}
      <div className="card"><strong>Total: ${total.toFixed(2)}</strong></div>
    </div>
  );
}
