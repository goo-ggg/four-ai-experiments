// Shared inference helpers: the same logic exists in ml/core.py
const AI = {
  norm(s){return s.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\u064B-\u0652\u0640]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\u0621-\u064A0-9 ]/g," ").replace(/([^0-9])\1{2,}/g,"$1").replace(/\s+/g," ").trim()},
  grams(s){const o=new Set();for(const w of this.norm(s).split(" ")){if(!w)continue;o.add("w:"+w);const p=" "+w+" ";for(let n=2;n<=4;n++)for(let i=0;i+n<=p.length;i++)o.add(p.slice(i,i+n))}return o},
  text(m,s){const idx=[...this.grams(s)].map(g=>m.vocab[g]).filter(i=>i!==undefined);const k=idx.length?1/Math.sqrt(idx.length):0;return this.softmax(m.bias.map((b,c)=>b+idx.reduce((a,i)=>a+m.coef[c][i]*k,0)),m.classes)},
  softmax(z,cls){const m=Math.max(...z),e=z.map(v=>Math.exp(v-m)),t=e.reduce((a,b)=>a+b);return cls.map((c,i)=>({c,p:e[i]/t})).sort((a,b)=>b.p-a.p)},
  trees(m,x){let s=m.init;for(const t of m.trees){let n=0;while(t.l[n]!==-1)n=x[t.f[n]]<=t.t[n]?t.l[n]:t.r[n];s+=m.lr*t.v[n]}return s},
  csv(rows,name){if(!rows.length)return;const h=Object.keys(rows[0]);const q=v=>`"${String(v).replace(/"/g,'""')}"`;const b=new Blob(["\ufeff"+[h.join(","),...rows.map(r=>h.map(k=>q(r[k])).join(","))].join("\n")],{type:"text/csv"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;a.click()},
  load(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}}, save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},
  num(s){ // "تلتميه وخمسين" -> 350
    s=this.norm(s);const d=s.match(/\d+/);if(d)return +d[0]*(/\d+\s*(الف|الاف)/.test(s)?1000:1);
    const W={"واحد":1,"دقيقتين":2,"اتنين":2,"تلات":3,"تلاته":3,"اربع":4,"اربعه":4,"خمس":5,"خمسه":5,"ست":6,"سته":6,"سبع":7,"سبعه":7,"تمن":8,"تمانيه":8,"تسع":9,"تسعه":9,"عشر":10,"عشره":10,"خمستاشر":15,"عشرين":20,"تلاتين":30,"اربعين":40,"خمسين":50,"ستين":60,"سبعين":70,"تمانين":80,"تسعين":90,"ميه":100,"ميت":100,"ميتين":200,"تلتميه":300,"ربعميه":400,"خمسميه":500,"ستميه":600,"سبعميه":700,"تمنميه":800,"تسعميه":900,"الف":1000,"الفين":2000};
    let t=0,f=false;for(let w of s.split(" ")){let v=W[w]??(w[0]==="و"?W[w.slice(1)]:undefined)??(w[0]==="ب"?W[w.slice(1)]:undefined);if(v!==undefined){t+=v;f=true}}return f?t:null}
};
if(typeof module!=="undefined")module.exports=AI;
const $=s=>document.querySelector(s);
function seg(el,opts,val,cb){el.innerHTML="";for(const[k,t]of opts){const b=document.createElement("button");b.type="button";b.textContent=t;b.setAttribute("aria-pressed",k===val);b.onclick=()=>{[...el.children].forEach(c=>c.setAttribute("aria-pressed",c===b));cb(k)};el.append(b)}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
