'use client';
import {useState} from 'react';
import {supabaseBrowser} from '@/lib/supabase-browser';
export default function ContactForm(){
 const [name,setName]=useState(''),[email,setEmail]=useState(''),[subject,setSubject]=useState(''),[message,setMessage]=useState(''),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setStatus('');try{const db=supabaseBrowser();const {error}=await db.from('contact_messages').insert({name,email,subject,message});if(error)throw error;setStatus('Your message has been sent. Thank you.');setName('');setEmail('');setSubject('');setMessage('')}catch(err:any){setStatus(err.message||'Unable to send your message. Please use the email link.')}setBusy(false)}
 return <form className="contact-form" onSubmit={submit}><label>Your name<input value={name} onChange={e=>setName(e.target.value)} required maxLength={120}/></label><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={254}/></label><label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)} maxLength={180}/></label><label>How can I help?<textarea value={message} onChange={e=>setMessage(e.target.value)} required minLength={10} maxLength={5000}/></label><button className="button primary" disabled={busy}>{busy?'Sending…':'Send message'}</button>{status&&<p className="contact-status">{status}</p>}</form>
}
