export type Row={id:number;name:string;status:'Ready'|'Review'|'Queued';latency:number};
export function generateRows(count:number):Row[]{
  const statuses:Row['status'][]=['Ready','Review','Queued'];
  return Array.from({length:count},(_,i)=>({id:i+1,name:'Session '+String(i+1).padStart(4,'0'),status:statuses[(i*7)%3],latency:30+(i*73)%470}));
}
export function selectRows(rows:Row[],query:string,status:string,sort:'id'|'latency',asc:boolean):Row[]{
  const q=query.trim().toLowerCase();return rows.filter(r=>r.name.toLowerCase().includes(q)&&(!status||r.status===status)).sort((a,b)=>(a[sort]-b[sort])*(asc?1:-1));
}
export function windowRange(total:number,scroll:number,height:number,rowHeight:number,overscan=4):[number,number]{
  if(rowHeight<=0)throw new Error('Invalid row height');
  const start=Math.min(total,Math.max(0,Math.floor(scroll/rowHeight)-overscan));
  return [start,Math.min(total,Math.ceil((Math.max(0,scroll)+height)/rowHeight)+overscan)];
}

