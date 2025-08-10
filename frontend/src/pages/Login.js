import React, {useState} from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API;
export default function Login(){ const [form,setForm]=useState({email:'',password:''}); const submit=async()=>{ const r=await axios.post(API+'/auth/login', form); localStorage.setItem('token', r.data.token); alert('Logged in'); }; return (<div style={{padding:20}}><h2>Login</h2><input placeholder='email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><br/><input placeholder='password' type='password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><br/><button onClick={submit}>Login</button></div>); }
