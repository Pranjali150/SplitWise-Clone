import React, { useState } from 'react';
import api from '../api';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const onSubmit=async e=>{
    e.preventDefault();
    try{
      const {data} = await api.post('/auth/login',{email,password});
      localStorage.setItem('token', data.token);
      window.location.href='/dashboard';
    }catch(e){
      setError(e.response?.data?.error||'Login failed');
    }
  };
  return (<form onSubmit={onSubmit} style={{maxWidth:360, display:'grid', gap:8}}>
    <h2>Login</h2>
    <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
    <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
    {error && <div style={{color:'red'}}>{error}</div>}
    <button>Login</button>
    <a href="/signup">Create account</a>
  </form>)
}
