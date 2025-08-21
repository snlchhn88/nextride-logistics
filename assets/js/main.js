
const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('siteNav');
if(toggle && nav){
  toggle.addEventListener('click', ()=>{ nav.style.display = (nav.style.display==='flex'?'none':'flex'); });
}

function track(){
  const input = document.getElementById('awb');
  const out = document.getElementById('trackResult');
  const id = (input.value||'').trim().toUpperCase();
  if(!id){ out.textContent='Enter a valid number'; return; }
  // Demo data
  const known = {
    'NRL123456789': {status:'In Transit', eta:'2 days', last:'Gurugram Hub'},
    'NRL987654321': {status:'Delivered', eta:'-', last:'POD signed by R. Kumar'}
  };
  const res = known[id];
  if(res){
    out.innerHTML = `<strong>${id}</strong><br>Status: ${res.status}<br>ETA: ${res.eta}<br>Last update: ${res.last}`;
  } else {
    out.innerHTML = `<strong>${id}</strong><br>Status: In Transit<br>ETA: 3–5 days<br>Last update: Scanned at origin`;
  }
}
window.track = track;
