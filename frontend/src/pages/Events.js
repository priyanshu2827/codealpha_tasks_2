import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API;
export default function Events(){
  const [events,setEvents]=useState([]);
  useEffect(()=>{ axios.get(API+'/events').then(r=>setEvents(r.data)).catch(()=>{}); },[]);
  return (<div style={{padding:20}}><h2>Events</h2>{events.map(e=>(<div key={e.id} style={{border:'1px solid #ddd',padding:10,margin:8}}><h3>{e.title}</h3><div>{e.location} — {new Date(e.start_time).toLocaleString()}</div><p>{e.description}</p></div>))}</div>);
}
