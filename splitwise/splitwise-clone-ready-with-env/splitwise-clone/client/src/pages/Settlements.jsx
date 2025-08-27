import React, { useState } from 'react';
import api from '../api';

export default function Settlements(){
  const [payer,setPayer]=useState('');
  const [payee,setPayee]=useState('');
  const [amount,setAmount]=useState('');
  const [note,setNote]=useState('');
  const submit=async e=>{
    e.preventDefault();
    await api.post('/settle',{payer_id:Number(payer), payee_id:Number(payee), amount:Number(amount), note});
    alert('Marked as paid');
    setPayer(''); setPayee(''); setAmount(''); setNote('');
  };
  return (<div>
    <h2>Settle Up</h2>
    <form onSubmit={submit} style={{display:'grid', gap:8, maxWidth:360}}>
      <input placeholder="Payer user id" value={payer} onChange={e=>setPayer(e.target.value)}/>
      <input placeholder="Payee user id" value={payee} onChange={e=>setPayee(e.target.value)}/>
      <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)}/>
      <input placeholder="Note" value={note} onChange={e=>setNote(e.target.value)}/>
      <button>Record Payment</button>
    </form>
  </div>)
}
