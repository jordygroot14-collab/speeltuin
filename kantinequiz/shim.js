/* Maakt van Firebase dezelfde "db" en "user" die de quiz in Claude gebruikte. */
(function(){
 var cfg=window.FIREBASE_CONFIG, ready=null;
 var qs=new URLSearchParams(location.search);
 if(qs.get('pin')){try{localStorage.setItem('oq_pin',qs.get('pin'))}catch(e){} history.replaceState(null,'',location.pathname+location.hash)}
 function pre(p){return p.replace(/^(quiz|teams|answers|pres|codes|links|teamcodes)(?=\/|$)/,'kq_$1')}
 function norm(s){return {exists:typeof s.exists==='function'?s.exists():!!s.exists,id:s.id,data:function(){return s.data()}}}
 function normQ(s){return {docs:s.docs.map(norm),fromCache:!!(s.metadata&&s.metadata.fromCache)}}
 function clean(o){return JSON.parse(JSON.stringify(o))}
 function init(){
  if(ready)return ready;
  ready=(async function(){
   if(!cfg||!cfg.apiKey||!window.firebase)throw new Error('firebase-config ontbreekt');
   if(!firebase.apps.length)firebase.initializeApp(cfg);
   var auth=firebase.auth(), fs=firebase.firestore();
   var u=await new Promise(function(res,rej){var off=auth.onAuthStateChanged(function(x){off();res(x)},rej)});
   if(!u){await auth.signInAnonymously();u=auth.currentUser}
   var uid=u.uid, host=false, pin=null;
   try{pin=localStorage.getItem('oq_pin')}catch(e){}
   if(pin){try{await fs.doc('hosts/'+uid).set({pin:String(pin)});host=true}catch(e){if(e.code!=='permission-denied')throw e;try{localStorage.removeItem('oq_pin')}catch(_){}console.warn('pincode niet geaccepteerd')}}
   var db={
    doc:function(p){var r=fs.doc(pre(p));return{
      get:async function(){return norm(await r.get())},
      set:function(d,o){return r.set(clean(d),o)},
      update:function(d){return r.update(clean(d))},
      delete:function(){return r.delete()},
      onSnapshot:function(f,e){return r.onSnapshot(function(s){f(norm(s))},e)}}},
    collection:function(p){var r=fs.collection(pre(p));return{
      onSnapshot:function(f,e,o){var n=function(s){f(normQ(s))};return o?r.onSnapshot(o,n,e):r.onSnapshot(n,e)}}}
   };
   var busy=null;
   db.reconnect=function(){if(!busy)busy=fs.disableNetwork().then(function(){return fs.enableNetwork()}).catch(function(e){console.warn(e)}).then(function(){busy=null});return busy};
   var user={isOwner:function(){return host},canEdit:function(){return host},id:async function(){return uid}};
   window.__JOIN=host?(location.origin+location.pathname.replace(/index\.html$/,'')):null;
   window.__IS_HOST=host;
   return {db:db,user:user,host:host};
  })();
  ready.catch(function(){ready=null});
  return ready}
 window.claude={use:async function(n){var r=await init();return n==='db'?r.db:n==='user'?r.user:null}};
 window.addEventListener('DOMContentLoaded',function(){
  init().then(function(r){
   if(r.host)return;
   var a=document.createElement('a');a.textContent='\uD83D\uDC51';a.href='#';a.setAttribute('aria-label','Quizmaster');
   a.style.cssText='position:fixed;right:0;bottom:0;width:64px;height:64px;display:flex;align-items:center;justify-content:center;font-size:30px;line-height:1;opacity:.35;text-decoration:none;z-index:50;-webkit-tap-highlight-color:transparent';
   a.onclick=function(e){e.preventDefault();var p=prompt('Pincode quizmaster:');if(p){try{localStorage.setItem('oq_pin',p)}catch(_){}location.reload()}};
   document.body.appendChild(a)
  }).catch(function(e){console.warn(e)})
 });
})();
