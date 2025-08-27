import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Friends from './pages/Friends.jsx'
import Groups from './pages/Groups.jsx'
import Expenses from './pages/Expenses.jsx'
import Settlements from './pages/Settlements.jsx'
import Reports from './pages/Reports.jsx'

function AppLayout({children}){
  return (
    <div style={{display:'grid', gridTemplateColumns:'240px 1fr', minHeight:'100vh'}}>
      <aside style={{padding:16, borderRight:'1px solid #eee'}}>
        <h2>SplitWise Clone</h2>
        <nav style={{display:'grid', gap:8, marginTop:12}}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/friends">Friends</Link>
          <Link to="/groups">Groups</Link>
          <Link to="/expenses">Expenses</Link>
          <Link to="/settlements">Settle up</Link>
          <Link to="/reports">Reports</Link>
        </nav>
      </aside>
      <main style={{padding:24}}>{children}</main>
    </div>
  )
}

function RequireAuth({children}){
  const token = localStorage.getItem('token');
  if(!token) return <Navigate to="/login" replace />
  return children;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
      <Route path="/*" element={
        <RequireAuth>
          <AppLayout>
            <Routes>
              <Route path="/dashboard" element={<Dashboard/>}/>
              <Route path="/friends" element={<Friends/>}/>
              <Route path="/groups" element={<Groups/>}/>
              <Route path="/expenses" element={<Expenses/>}/>
              <Route path="/settlements" element={<Settlements/>}/>
              <Route path="/reports" element={<Reports/>}/>
            </Routes>
          </AppLayout>
        </RequireAuth>
      }/>
    </Routes>
  </BrowserRouter>
)
