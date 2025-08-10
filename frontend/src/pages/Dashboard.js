import React, {useEffect, useState} from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API;
export default function Dashboard(){ const [regs,setRegs]=useState([]); useEffect(()=>{ const t=localStorage.getItem('token'); axios.get(API+'/registrations/me',{ headers: { Authorization: 'Bearer '+t }}).then(r=>setRegs(r.data)).catch(()=>{}); },[]); return (<div style={{padding:20}}><h2>My Registrations</h2>{regs.map(r=>(<div key={r.id} style={{border:'1px solid #ddd',padding:8,margin:8}}><div>{r.event?.title}</div><div>Status: {r.status}</div></div>))}</div>); }
