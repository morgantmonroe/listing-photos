window.VT={sleep:ms=>new Promise(r=>setTimeout(r,ms)),
set:(el,v)=>{Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set.call(el,v);['input','change','blur'].forEach(e=>el.dispatchEvent(new Event(e,{bubbles:true})));},
vis:sel=>[...document.querySelectorAll(sel)].find(e=>e.offsetParent),
leaf:(t,starts)=>[...document.querySelectorAll('*')].find(e=>e.offsetParent&&e.children.length===0&&(starts?e.textContent.trim().startsWith(t):e.textContent.trim()===t)),
close:async()=>{document.body.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));document.body.click();await VT.sleep(500);},
open:async(name)=>{const i=VT.vis(`input[name=${name}]`);i.scrollIntoView({block:'center'});i.click();await VT.sleep(900);return i;},
pick:async(name,vals,starts)=>{await VT.open(name);const out=[];for(const v of vals){const e=VT.leaf(v,starts);if(e){e.click();out.push(v);await VT.sleep(500);}else out.push(v+'?');}await VT.close();return name+'='+VT.vis(`input[name=${name}]`).value;},
search:async(name,q,pickText)=>{await VT.open(name);const s=[...document.querySelectorAll('input')].find(i=>i.offsetParent&&/find a category|search brands/i.test(i.placeholder||''));if(s){VT.set(s,q);await VT.sleep(1500);}const e=VT.leaf(pickText);if(e)e.click();await VT.sleep(800);await VT.close();return name+'='+VT.vis(`input[name=${name}]`).value;},
build:async(k)=>{const c=JSON.parse(localStorage.NK)[k],P=localStorage.NKP,r=[];
 const inp=document.querySelector('input[type=file]');const files=await Promise.all(c.photos.map(async n=>new File([await (await fetch('https://raw.githubusercontent.com/morgantmonroe/listing-photos/'+P+'/item75/'+n+'.jpg')).blob()],n+'.jpg',{type:'image/jpeg'})));const dt=new DataTransfer();files.forEach(f=>dt.items.add(f));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));await VT.sleep(7000);
 VT.set(VT.vis('[name=title]'),c.t);VT.set(VT.vis('[name=description]'),c.full);
 r.push('photos '+files.length);return r.join(' || ');}};
