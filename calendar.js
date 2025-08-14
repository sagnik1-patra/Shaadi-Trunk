
// ===================== calendar.js =====================
class MiniCalendar{
  constructor({el, blocked=[], partial=[], onSelect=()=>{}}){
    this.el = el;
    this.blocked = new Set(blocked);
    this.partial = new Set(partial);
    this.onSelect = onSelect;
    const now = new Date();
    this.year = now.getFullYear();
    this.month = now.getMonth();
    this.selected = null;
    this.render();
  }
  shift(delta){
    this.month += delta;
    if(this.month<0){ this.month=11; this.year--; }
    if(this.month>11){ this.month=0; this.year++; }
    this.render();
  }
  isSameDay(a,b){
    return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();
  }
  fmt(d){
    const m = String(d.getMonth()+1).padStart(2,'0');
    const day = String(d.getDate()).padStart(2,'0');
    return `${d.getFullYear()}-${m}-${day}`;
  }
  render(){
    const root = document.createElement('div');
    const head = document.createElement('div');
    head.className='cal-head';
    const monthName = new Date(this.year, this.month, 1).toLocaleString('en-IN',{month:'long', year:'numeric'});
    head.innerHTML = `<button class="btn icon" aria-label="Prev"><i class="ri-arrow-left-s-line"></i></button><div><strong>${monthName}</strong></div><button class="btn icon" aria-label="Next"><i class="ri-arrow-right-s-line"></i></button>`;
    const [prevBtn, , nextBtn] = head.querySelectorAll('button');
    prevBtn.onclick = ()=> this.shift(-1);
    nextBtn.onclick = ()=> this.shift(1);

    const grid = document.createElement('div');
    grid.className='cal-grid';
    const days = ['Su','Mo','Tu','We','Th','Fr','Sa'];
    days.forEach(d=>{ const s=document.createElement('div'); s.className='muted'; s.style.textAlign='center'; s.textContent=d; grid.appendChild(s); });

    const first = new Date(this.year, this.month, 1);
    const last = new Date(this.year, this.month+1, 0);
    for(let i=0;i<first.getDay();i++){ const b=document.createElement('div'); grid.appendChild(b); }

    const today = new Date(); today.setHours(0,0,0,0);
    for(let day=1; day<=last.getDate(); day++){
      const d = new Date(this.year, this.month, day);
      const btn = document.createElement('button');
      btn.textContent = String(day);
      const iso = this.fmt(d);
      let disabled = d < today || this.blocked.has(iso);
      if(disabled) btn.disabled = true;
      if(this.selected && this.isSameDay(d, this.selected)) btn.classList.add('selected');
      if(this.blocked.has(iso)) btn.style.background = '#fee2e2';
      else if(this.partial.has(iso)) btn.style.background = '#fff7ed';
      btn.onclick = ()=>{ this.selected = d; this.onSelect(this.fmt(d)); this.render(); };
      grid.appendChild(btn);
    }

    this.el.innerHTML='';
    this.el.appendChild(head);
    this.el.appendChild(grid);
    const legend = document.createElement('div');
    legend.className='legend';
    legend.innerHTML = '<span class="dot"></span><span>Available</span> <span class="dot partial"></span><span>Limited</span> <span class="dot blocked"></span><span>Unavailable</span>';
    this.el.appendChild(legend);
  }
}
