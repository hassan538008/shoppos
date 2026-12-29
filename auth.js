'use strict';
(() => {
 const key='shoppos-session-v15';
 const page=document.getElementById('login-screen'),form=document.getElementById('login-form'),heading=document.getElementById('auth-heading'),intro=document.getElementById('auth-intro'),error=document.getElementById('login-error'),submit=document.getElementById('login-submit'),switchBtn=document.getElementById('login-switch'),password=document.getElementById('login-password'),email=document.getElementById('login-email');
 const reg=document.getElementById('register-fields'),confirmFields=document.getElementById('confirm-fields'),owner=document.getElementById('login-owner'),shop=document.getElementById('login-shop');
 let mode='login',session=null,unlocked=false,locked=false,busy=false,lastActive=Date.now(),timer;
 function token(){return session?.token||''}
 function request(action,data={},auth=''){return window.shopPOSLocalAuth.request(action,data,auth)}
 function showError(message){error.textContent=message||''}
 function setMode(value){mode=value==='register'?'register':'login';const signup=mode==='register';heading.textContent=signup?'Create your shop account':'Welcome back';intro.textContent=signup?'Create a workspace for your business.':('Sign in to your shop on this device.');reg.hidden=!signup;confirmFields.hidden=!signup;owner.required=shop.required=signup;document.getElementById('login-confirm').required=signup;password.autocomplete=signup?'new-password':'current-password';password.minLength=signup?12:1;submit.textContent=signup?'Create shop account':'Sign in';switchBtn.textContent=signup?'Already registered? Sign in':'Create your shop account';showError('')}
 function setBusy(value){busy=value;submit.disabled=value;switchBtn.disabled=value;submit.textContent=value?'Please wait…':mode==='register'?'Create shop account':'Sign in'}
 function persist(s){session=s;try{sessionStorage.setItem(key,JSON.stringify(s))}catch{}}
 function loadScript(src){return new Promise((resolve,reject)=>{let script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=()=>reject(new Error('Failed to load POS files. Please reopen the app.'));document.body.append(script)})}
 async function unlock(s){
  if(unlocked||locked)return;if(!s.accountId||!s.role)throw new Error("Please update ShopPOS before signing in.");window.shopPOSAccount={accountId:s.accountId,role:s.role,email:s.email,ownerName:s.ownerName,shopName:s.shopName};window.shopPOSStorageKey=k=>"shoppos-client-"+s.accountId+"-"+k;persist(s);unlocked=true;lastActive=Date.now();
  // Existing data is not read or rendered until the server validates the session.
  document.getElementById('splash').hidden=false;
  page.hidden=true;
  try{const suffix=location.protocol==='file:'?'':'?v=15';if(typeof window.ShopPOSLoadApp==='function')await window.ShopPOSLoadApp();else{await loadScript('sync.js'+suffix);await loadScript('app.js'+suffix)};timer=setInterval(()=>{if(Date.now()>session.expiresAt||Date.now()-lastActive>30*60*1000)lock('Session locked. Sign in again.');else if(true)checkSession()},60000)}
  catch(e){unlocked=false;session=null;try{sessionStorage.removeItem(key)}catch{};document.getElementById('splash').hidden=true;page.hidden=false;showError(e.message)}
 }
 let checking=false;
 async function checkSession(){if(checking||!session||locked)return;checking=true;try{const r=await request('session',{},token());if(r.status===401)lock('Your session expired. Sign in again.')}catch{}finally{checking=false}}
 async function lock(message='',revoke=false){
  if(locked)return;locked=true;const old=token();session=null;clearInterval(timer);
  try{sessionStorage.removeItem(key);if(message)sessionStorage.setItem('shoppos-login-message',message)}catch{}
  document.getElementById('app').hidden=true;document.getElementById('modal').hidden=true;page.hidden=false;setBusy(true);
  if(revoke&&old){try{await Promise.race([request('logout',{},old),new Promise(r=>setTimeout(r,2500))])}catch{}}
  location.reload()
 }
 window.shopPOSAuthToken=token;
 window.shopPOSAuthRequest=request;
 window.shopPOSLock=lock;
 window.shopPOSLogout=()=>lock('You have signed out.',true);
 window.shopPOSChangePassword=async(current,password)=>{const r=await request('change-password',{current,password},token());if(r.status!==200)throw new Error(r.data.error||'Unable to change password');await lock('Password changed. Sign in with your new password.')};
 for(const ev of ['pointerdown','keydown','touchstart'])document.addEventListener(ev,()=>{lastActive=Date.now()},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&unlocked){if(Date.now()-lastActive>30*60*1000||Date.now()>session.expiresAt)lock('Session locked. Sign in again.');else checkSession()}});
 switchBtn.addEventListener('click',()=>setMode(mode==='login'?'register':'login'));
 document.getElementById('login-show').addEventListener('click',e=>{password.type=password.type==='password'?'text':'password';e.currentTarget.textContent=password.type==='password'?'Show':'Hide';e.currentTarget.setAttribute('aria-pressed',password.type==='text'?'true':'false')});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy)return;showError('');
  if(mode!=='login'&&password.value!==document.getElementById('login-confirm').value){showError('Passwords do not match.');return}
  setBusy(true);
  try{const r=await request(mode,{email:email.value,password:password.value,...(mode==='register'?{ownerName:owner.value,shopName:shop.value}:{})});
   if(r.status!==200&&r.status!==201)throw new Error(r.data.error||'Could not sign in.');
   password.value='';document.getElementById('login-confirm').value='';await unlock(r.data)
  }catch(e){showError(e.name==='AbortError'?'Connection timed out. Please try again.':e.message||'Login service unavailable.')}
  finally{setBusy(false)}
 });
 async function start(){
   document.getElementById('splash').hidden=true;
   const params=new URLSearchParams(location.search);setMode(params.get('register')==='1'?'register':'login');
   let saved;
   try{saved=JSON.parse(sessionStorage.getItem(key)||'null');let m=sessionStorage.getItem('shoppos-login-message');if(m){showError(m);sessionStorage.removeItem('shoppos-login-message')}}catch{}
   if(saved?.token&&saved.expiresAt>Date.now()){
    setBusy(true);try{let r=await request('session',{},saved.token);if(r.status===200){await unlock({...saved,...r.data});return}}catch{showError('Please sign in to your local account again.')}finally{setBusy(false)}
    try{sessionStorage.removeItem(key)}catch{}
   }

 }
 if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
 start();
})();
