import React, {useState} from 'react';
import { signup } from '../services/api';

export default function Signup(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const handle = async (e)=>{
    e.preventDefault();
    try{
      const data = await signup(name,email,password);
      if(data.token){ localStorage.setItem('token', data.token); alert('Signed up and logged in'); }
    }catch(err){ alert(err?.response?.data?.error || 'Signup failed'); }
  };

  return (
    <div className="card">
      <h2>Signup</h2>
      <form onSubmit={handle}>
        <div><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required /></div>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
        <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
        <div style={{marginTop:8}}><button type="submit">Signup</button></div>
      </form>
    </div>
  );
}
