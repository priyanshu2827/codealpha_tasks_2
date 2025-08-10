import React, {useState} from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API;
export default function Register(){ const [form,setForm]=useState({name:'',email:'',password:''}); const submit=async()=>{ await axios.post(API+'/auth/register', form); alert('Registered!'); }; return (<div style={{padding:20}}><h2>Register</h2><input placeholder='name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><br/><input placeholder='email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><br/><input placeholder='password' type='password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><br/><button onClick={submit}>Register</button></div>); }
