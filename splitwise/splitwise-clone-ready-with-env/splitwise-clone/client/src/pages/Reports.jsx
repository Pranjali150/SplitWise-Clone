import React from 'react';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export default function Reports(){
  return (<div>
    <h2>Reports</h2>
    <div style={{display:'flex', gap:8}}>
      <a href={API + '/export/csv'} target="_blank" rel="noreferrer"><button>Export CSV</button></a>
      <a href={API + '/export/pdf'} target="_blank" rel="noreferrer"><button>Export PDF</button></a>
    </div>
  </div>)
}
