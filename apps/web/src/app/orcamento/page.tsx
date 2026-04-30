'use client';
import { useState } from 'react';
export default function Orcamento(){ const [ok,setOk]=useState('');
return <main style={{padding:24}}><h1>Orçamento</h1><form onSubmit={async(e)=>{e.preventDefault();const fd=new FormData(e.currentTarget);await fetch((process.env.NEXT_PUBLIC_API_URL||'http://localhost:3001')+'/api/leads',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(fd))});setOk('Lead enviado com sucesso');}}><input name='name' placeholder='Nome' required/><input name='phone' placeholder='Telefone' required/><button>Enviar</button></form><p>{ok}</p></main>
}
