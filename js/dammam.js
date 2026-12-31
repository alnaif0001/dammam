/* الدمام والخبر والظهران only: the sea by month on the home page, the seven wells and the way down on well.html */
(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},w=$('when');
if(w){var M=JSON.parse(w.dataset.months),bs=[].slice.call(w.querySelectorAll('[data-m]')),tk=w.querySelector('.tank'),
 set=function(n){$('sx-a').textContent=M[n][0]+'°';$('sx-s').textContent=M[n][1]+'°';$('sx-t').textContent=M[n][2];tk.style.setProperty('--h',M[n][3]+'%');bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n))})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())}
var c=$('wc');
if(c){var ws=[].slice.call(d.querySelectorAll('[data-w]'));ws.forEach(function(b){b.addEventListener('click',function(){ws.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});c.innerHTML=$('w-'+b.dataset.w).innerHTML})});
 var dv=d.querySelector('.dv'),S=JSON.parse(dv.dataset.stops),r=$('dr'),go=function(){var n=+r.value;$('dm').textContent=S[n].toLocaleString('en-US');$('dc').innerHTML=$('d-'+n).innerHTML;$('col').style.setProperty('--y',Math.max(2,S[n]/15-3)+'%');r.setAttribute('aria-valuetext',S[n]+' متر')};
 r.addEventListener('input',go);[].forEach.call(d.querySelectorAll('[data-dn]'),function(b){b.addEventListener('click',function(){r.value=Math.min(S.length-1,Math.max(0,+r.value+ +b.dataset.dn));go()})});go()}
})();
