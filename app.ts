import './style.css';
import * as core from './core.js';

const root = document.querySelector<HTMLDivElement>('#app')!;
root.innerHTML = '<header><div class="top"><span class="mark" aria-hidden="true">P</span><strong>Data Grid Explorer</strong><span class="tag">Portfolio lab</span></div></header><main class="page"><div class="intro"><div class="eyebrow">Interactive project</div><h1>Data Grid Explorer</h1><p>Explore a large dataset with sorting, filters and windowed rendering.</p></div><div id="workspace"></div></main>';
const workspace = document.querySelector<HTMLDivElement>('#workspace')!;
const view = (html: string) => { workspace.innerHTML = html; };
const el = <T extends Element = HTMLElement>(selector: string) => workspace.querySelector<T>(selector)!;
const esc = (value: unknown) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const download = (name: string, data: BlobPart, type: string) => {
  const url = URL.createObjectURL(new Blob([data], {type}));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const rows=core.generateRows(10000),height=44;let selected=rows,sort:'id'|'latency'='id',asc=true;
view('<section class="panel stack"><div class="row between"><h2>Session explorer</h2><span class="pill" id="total"></span></div><div class="row"><label class="field grow">Search<input id="query" placeholder="Session ID"></label><label class="field">Status<select id="status"><option value="">All</option><option>Ready</option><option>Review</option><option>Queued</option></select></label><label class="field">Sort<select id="sort"><option value="id">ID</option><option value="latency">Latency</option></select></label><button id="dir">Ascending</button></div><div class="row" style="display:grid;grid-template-columns:1fr 2fr 1fr 1fr;padding:0 .8rem"><strong>ID</strong><strong>Name</strong><strong>Status</strong><strong>Latency</strong></div><div id="viewport" tabindex="0" aria-label="Scrollable session results" style="height:360px;overflow:auto;position:relative;border:1px solid var(--line);border-radius:12px"><div id="spacer" style="position:relative"><div id="visible" style="position:absolute;left:0;right:0"></div></div></div><small>10,000 generated records. Only the visible rows are rendered.</small></section>');
const viewport=el<HTMLElement>('#viewport');
function draw(){const [a,b]=core.windowRange(selected.length,viewport.scrollTop,viewport.clientHeight,height);
  const visible=el<HTMLElement>('#visible');visible.style.top=(a*height)+'px';
  visible.innerHTML=selected.slice(a,b).map(r=>'<div style="height:44px;display:grid;grid-template-columns:1fr 2fr 1fr 1fr;align-items:center;padding:0 .8rem;border-bottom:1px solid var(--line);font-size:.85rem"><span>'+r.id+'</span><span>'+esc(r.name)+'</span><span>'+r.status+'</span><span>'+r.latency+' ms</span></div>').join('');
}
function filter(){selected=core.selectRows(rows,el<HTMLInputElement>('#query').value,el<HTMLSelectElement>('#status').value,sort,asc);
  el('#total').textContent=selected.length.toLocaleString()+' results';el<HTMLElement>('#spacer').style.height=(selected.length*height)+'px';viewport.scrollTop=0;draw();}
viewport.onscroll=draw;el<HTMLInputElement>('#query').oninput=filter;el<HTMLSelectElement>('#status').onchange=filter;
el<HTMLSelectElement>('#sort').onchange=e=>{sort=(e.target as HTMLSelectElement).value as typeof sort;filter();};
el('#dir').onclick=()=>{asc=!asc;el('#dir').textContent=asc?'Ascending':'Descending';filter();};filter();

