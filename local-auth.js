'use strict';
// A device-local password gate; it is not a hosted identity provider.
// Like other local apps, users with browser/profile or OS access can read
// local records. Account IDs isolate normal UI access. Keep encrypted OS storage.
window.shopPOSLocalAuth=(()=>{
 const key='shoppos-local-accounts-v15',sessions='shoppos-local-sessions-v15';
 const enc=new TextEncoder();
 const bytes=v=>Uint8Array.from(atob(v),c=>c.charCodeAt(0));
 const b64=x=>btoa(String.fromCharCode(...new Uint8Array(x)));
 const random=()=>b64(crypto.getRandomValues(new Uint8Array(32))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const salt=()=>b64(crypto.getRandomValues(new Uint8Array(24)));
 const passOK=x=>typeof x==='string'&&x.trim().length>=12&&x.length<=128;
 const emailOK=x=>typeof x==='string'&&x.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x);
 const accounts=()=>JSON.parse(localStorage.getItem(key)||'[]');
 const readSessions=()=>JSON.parse(sessionStorage.getItem(sessions)||'{}');
 const put=(name,value,storage=localStorage)=>storage.setItem(name,JSON.stringify(value));
 const clean=x=>typeof x==='string'?x.trim().replace(/[\x00-\x1f\x7f]/g,'').slice(0,80):'';
 const fail=(error,status=400)=>({status,data:{error}});
 const ok=(data,status=200)=>({status,data});
 const accountData=a=>({accountId:a.id,role:'client',ownerName:a.ownerName,shopName:a.shopName,email:a.email});
 let failures=0,lastFailure=0;
 async function verifier(password,s){if(!crypto?.subtle)throw Error('Update your browser or Android System WebView for secure local login.');const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);return b64(await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes(s),iterations:210000,hash:'SHA-256'},key,256))}
 const safeEqual=(a,b)=>{if(typeof a!=='string'||a.length!==b.length)return false;let result=0;for(let i=0;i<a.length;i++)result|=a.charCodeAt(i)^b.charCodeAt(i);return result===0};
 function issue(a){const token=random(),expiresAt=Date.now()+12*60*60*1000;put(sessions,{[token]:{id:a.id,expiresAt}},sessionStorage);return {token,expiresAt,...accountData(a)}}
 async function request(action,data={},token=''){
  try{
   const records=accounts(),email=String(data.email||'').trim().toLowerCase();
   if(action==='register'){
    if(!emailOK(email)||!passOK(data.password)||!clean(data.ownerName)||!clean(data.shopName))return fail('Enter your shop name, email and a password of at least 12 characters.');
    if(records.some(a=>a.email===email))return fail('An account with this email already exists on this device.',409);
    const s=salt(),a={id:random(),email,ownerName:clean(data.ownerName),shopName:clean(data.shopName),salt:s,verifier:await verifier(data.password,s)};
    const recent=accounts();if(recent.some(x=>x.email===email))return fail('Account already exists on this device.',409);recent.push(a);put(key,recent);return ok(issue(a),201)
   }
   if(action==='login'){
    if(failures>=8&&Date.now()-lastFailure<30000)return fail('Too many attempts. Try again in 30 seconds.',429);
    if(Date.now()-lastFailure>=30000)failures=0;
    const a=records.find(a=>a.email===email);
    if(!a||typeof data.password!=='string'||data.password.length>128||!safeEqual(a.verifier,await verifier(data.password,a.salt))){failures++;lastFailure=Date.now();return fail('Invalid email or password on this device.',401)}
    failures=0;return ok(issue(a))
   }
   const saved=readSessions(),sess=saved[token],a=records.find(x=>x.id===sess?.id);
   if(!a||!sess||Date.now()>=sess.expiresAt)return fail('Sign in again.',401);
   if(action==='session')return ok({...accountData(a),expiresAt:sess.expiresAt});
   if(action==='logout'){delete saved[token];put(sessions,saved,sessionStorage);return ok({ok:true})}
   if(action==='change-password'){
    if(typeof data.current!=='string'||!safeEqual(a.verifier,await verifier(data.current,a.salt)))return fail('Current password is incorrect.',403);
    if(!passOK(data.password))return fail('Use a new password of at least 12 characters.');
    a.salt=salt();a.verifier=await verifier(data.password,a.salt);put(key,records);put(sessions,{},sessionStorage);return ok({ok:true})
   }
   return fail('Not found',404);
  }catch(e){return fail(e?.name==='QuotaExceededError'?'Device storage is full. Free space and try again.':(e?.message||'Local login unavailable'),503)}
 }
 return {request};
})();
