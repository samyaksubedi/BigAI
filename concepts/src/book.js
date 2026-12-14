{const opt=(n,v,c)=>`<label><input type="radio" name="${n}" value="${v}" ${c?'checked':''}><span>${v}</span></label>`;
const days=[];for(let d=new Date();days.length<5;){d.setDate(d.getDate()+1);if(d.getDay()!==6&&d.getDay()!==0)days.push(d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}))}
document.getElementById('bk-day').innerHTML=days.map((d,i)=>opt('d',d,!i)).join('');
document.getElementById('bk-time').innerHTML=['10:30','12:00','14:00','15:30','17:00'].map((d,i)=>opt('h',d,!i)).join('');
const f=document.getElementById('bk');
f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);document.getElementById('bk-out').textContent=`${d.get('t')}, ${d.get('d')} at ${d.get('h')}. This is a design preview, so nothing was booked. The live page will confirm through Cal.com.`});
window.setTalk=(type,note)=>{f.querySelector(`[name=t][value="${type}"]`).checked=true;if(note!==undefined)document.getElementById('bk-note').value=note};
document.querySelectorAll('[data-talk]').forEach(a=>a.addEventListener('click',()=>setTalk(a.dataset.talk,a.dataset.note)));
const bar=document.querySelector('.stick'),hero=document.querySelector('.hero'),book=document.getElementById('book');
if(bar){const upd=()=>{const b=book.getBoundingClientRect();bar.classList.toggle('on',hero.getBoundingClientRect().bottom<200&&(b.top>innerHeight*.8||b.bottom<0))};addEventListener('scroll',upd,{passive:true});upd()}
const mb=document.getElementById('mb');if(mb){const nav=mb.closest('header');const set=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};mb.addEventListener('click',()=>set(!nav.classList.contains('open')));nav.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>set(false)))}}
