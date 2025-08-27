import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Groups(){
  const [groups,setGroups]=useState([]);
  const [name,setName]=useState('');
  const create=async e=>{
    e.preventDefault();
    await api.post('/groups',{name, members:[]});
    setName(''); load();
  }
  const load=()=> api.get('/groups').then(r=>setGroups(r.data.groups));
  useEffect(load,[]);
  return (<div>
    <h2>Groups</h2>
    <form onSubmit={create} style={{display:'flex', gap:8}}>
      <input placeholder="Group name" value={name} onChange={e=>setName(e.target.value)} />
      <button>Create</button>
    </form>
    <ul style={{marginTop:16}}>
      {groups.map(g=>(<li key={g.id}>{g.name}</li>))}
    </ul>
  </div>)
}
