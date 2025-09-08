import React, {useState} from 'react';
import { login, setAuthToken } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const navigate = useNavigate();

  const handle = async (e)=>{
    e.preventDefault();
    try{
      const data = await login(email,password);
      if(data.token){ localStorage.setItem('token', data.token); setAuthToken(data.token); alert('Logged in'); navigate('/'); }
    }catch(err){ alert(err?.response?.data?.error || 'Login failed'); }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={handle}>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
        <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
        <div style={{marginTop:8}}><button type="submit">Login</button></div>
      </form>
    </div>
  );
}
