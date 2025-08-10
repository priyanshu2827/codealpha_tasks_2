import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Events from './pages/Events';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
function App(){
  return (<BrowserRouter>
    <nav style={{padding:10,background:'#f6f6f6'}}><Link to='/'>Events</Link> | <Link to='/register'>Register</Link> | <Link to='/login'>Login</Link> | <Link to='/dashboard'>Dashboard</Link> | <Link to='/admin'>Admin</Link></nav>
    <Routes>
      <Route path='/' element={<Events/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/dashboard' element={<Dashboard/>} />
      <Route path='/admin' element={<Admin/>} />
    </Routes>
  </BrowserRouter>);
}
export default App;
