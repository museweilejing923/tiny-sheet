import*as fs from'node:fs';
process.umask(18);
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const TYO={number:0,string:1,boolean:2},ty=v=>TYO[typeof v]??-1,e=v=>ty(v)<0&&v!==null,TR='TRUE',FA='FALSE',cc=x=>x.charCodeAt(0)-64;
const[DV,VL,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({c}));
let C,F,MO,CIR,T,P;
const nN=v=>{const t=ty(v);if(t<1)return v===null?0:v;if(t===2)return v?1:0;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%)?\s*$/i.exec(v);if(!m)throw VL;const x=+m[1];return m[2]?x/100:x;};
const tT=v=>{const t=ty(v);return t===1?v:v===null?'':t===2?v?TR:FA:v===0?'0':''+(+v.toPrecision(15));};
const bB=v=>{const t=ty(v);if(t===2)return v;if(t<1)return!!v;const u=v.toUpperCase();if(u===TR)return true;if(u===FA)return false;throw VL;};
const iI=v=>Math.trunc(nN(v));
const cm=(a,b)=>{const x=ty(a),y=ty(b);if(x!==y)return x<y?-1:1;if(x<2){if(x){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}return a-b;};
const ckS=s=>{if(!(s>=61&&s<=2958465))throw NU;return s;};
const pr=x=>{const m=/([A-Z])\$?(\d+)/.exec(x);return[cc(m[1]),+m[2]];};
const tok=s=>{const t=[];for(const m of s.matchAll(/\s+|"((?:[^"]|"")*)"|(\d+(?:\.\d+)?)|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z0-9_.]+)|(<>|<=|>=)|(\S)/g)){
if(m[1]!==undefined)t.push([0,m[1].replace(/""/g,'"')]);
else if(m[2]!==undefined)t.push([0,+m[2]]);
else if(m[3]!==undefined){const p=m[3].split(':'),a=pr(p[0]);if(p[1]){const b=pr(p[1]);t.push([2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]);}else t.push([1,a[0],a[1]]);}
else t.push(m[4]!==undefined?[3,m[4].toUpperCase()]:[4,m[5]||m[6]]);}
return t;};
const op=o=>T[P]&&T[P][0]===4&&T[P][1]===o;
const lv=(f,os)=>{let l=f();while(T[P]&&T[P][0]===4&&os.includes(T[P][1]))l=[7,T[P++][1],l,f()];return l;};
const pC=()=>lv(pK,'=<> < > <= >='),pK=()=>lv(pA,'&'),pA=()=>lv(pM,'+-'),pM=()=>lv(pW,'*/'),pW=()=>lv(pP,'^');
const pP=()=>{let x=pS();while(op('%'))x=[6,'%',x],P++;return x;};
const pS=()=>{if(op('-')||op('+'))return[6,T[P++][1],pS()];return pR();};
const pR=()=>{const t=T[P++];if(!t)return[0,null];if(t[0]<3)return t;if(t[1]==='('){const x=pC();P++;return x;}const n=t[1];if(op('(')){P++;const a=[];while(!op(')')){a.push(pC());if(op(','))P++;else break;}P++;return[8,n,a];}return n===TR?[0,true]:n===FA?[0,false]:[5,n];};
const rc=(c,r)=>{const k=c*1e6+r,x=C.get(k);if(!x)return null;if(!x.f)return x.v;if(CIR.has(k))return CI;let v=MO.get(k);if(v===undefined){try{v=ev(x.a);}catch(z){v=z;}MO.set(k,v);}return v??0;};
const rd=(c,r)=>{const v=rc(c,r);if(e(v))throw v;return v;};
const isR=n=>n[0]>0&&n[0]<3,rect=n=>n[0]===1?[n[1],n[2],n[1],n[2]]:n.slice(1);
const scan=(n,f)=>{const[c1,r1,c2,r2]=rect(n);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)f(rc(c,r));};
const each=(a,rf,vf)=>{for(const g of a)isR(g)?scan(g,rf):vf(g);};
const dflt=v=>[0,'',false][ty(v)];
const ev=n=>{const k=n[0];
if(k<2)return k?rd(n[1],n[2]):n[1];if(k<6)throw k===2?VL:NM;
if(k===6){if(n[1]==='+')return ev(n[2]);const x=nN(ev(n[2]));return n[1]==='-'?x===0?0:-x:x/100;}
if(k===7){const o=n[1],a=ev(n[2]);
if(o==='&')return tT(a)+tT(ev(n[3]));
if(o.length>1||'<>='.includes(o)){let x=a,y=ev(n[3]);
if(x===null&&y===null)return o==='='||o[1]==='=';
if(x===null)x=dflt(y);if(y===null)y=dflt(x);
const c=cm(x,y);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
const x=nN(a),y=nN(ev(n[3]));
const z=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?y===0?DV:x/y:x===0&&y===0?NU:x===0&&y<0?DV:x**y;
if(e(z))throw z;if(!isFinite(z))throw NU;return z===0?0:z;}
if(!FN[n[1]])throw NM;return FN[n[1]](n[2]);};
const look=(v,n,g,t)=>{let f=-1;const tv=ty(v);for(let i=0;i<n;i++){const c=g(i);if(ty(c)!==tv)continue;const k=cm(c,v);if(!t){if(!k)return i;}else if(k*t<=0)f=i;else break;}return f;};
const ia=(a,i)=>iI(ev(a[i])),bad=(a,lo,hi)=>a.length<lo||a.length>hi;
const agg=(m,a)=>{let s=0,cnt=0,mn=1/0,mx=-1/0;const add=x=>{s+=x;cnt++;if(x<mn)mn=x;if(x>mx)mx=x;};
each(a,v=>{if(e(v))throw v;if(ty(v)===0)add(v);},g=>add(nN(ev(g))));
if(m<2){if(!isFinite(s))throw NU;if(m===0)return s===0?0:s;if(!cnt)throw DV;return s/cnt;}
return cnt?m===2?mn:mx:0;};
const vr=a=>{const v=ev(a[0]);if(v===null)throw NA;if(!isR(a[1]))throw VL;return[v,rect(a[1])];};
const ymd=(a,i)=>{if(bad(a,1,1))throw VL;const s=ckS(Math.floor(nN(ev(a[0])))),dt=new Date((s-25569)*864e5);return[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()][i];};
const lr=(a,lf)=>{if(bad(a,1,2))throw VL;const s=tT(ev(a[0])),n=a[1]?ia(a,1):1;if(n<0)throw VL;return lf?s.slice(0,n):n===0?'':s.slice(-n);};
const FN={SUM:a=>agg(0,a),AVERAGE:a=>agg(1,a),MIN:a=>agg(2,a),MAX:a=>agg(3,a),
COUNT:a=>{let cnt=0;each(a,v=>ty(v)===0&&cnt++,g=>{try{const v=ev(g),t=ty(v);if(t===0||t===2||t===1&&(nN(v),true))cnt++;}catch{}});return cnt;},
CONCAT:a=>{let o='';each(a,v=>{if(e(v))throw v;o+=tT(v);},g=>o+=tT(ev(g)));return o;},
IF:a=>{if(bad(a,2,3))throw VL;return bB(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{if(bad(a,3,4))throw VL;const[v,[c1,r1,c2,r2]]=vr(a);const col=ia(a,2),ap=a[3]?bB(ev(a[3])):true;if(col<1)throw VL;if(col>c2-c1+1)throw RF;const i=look(v,r2-r1+1,i=>rc(c1,r1+i),ap?1:0);if(i<0)throw NA;return rd(c1+col-1,r1+i);},
INDEX:a=>{if(bad(a,2,3))throw VL;if(!isR(a[0]))throw VL;const[c1,r1,c2,r2]=rect(a[0]),h=r2-r1+1,w=c2-c1+1;let row=ia(a,1),col=1;if(a[2])col=ia(a,2);else if(h===1&&w>1){col=row;row=1;}if(row<1||col<1)throw VL;if(row>h||col>w)throw RF;return rd(c1+col-1,r1+row-1);},
MATCH:a=>{if(bad(a,2,3))throw VL;const[v,[c1,r1,c2,r2]]=vr(a);const t=a[2]?Math.sign(ia(a,2)):1;if(r2>r1&&c2>c1)throw NA;const w=c2-c1+1,i=look(v,w*(r2-r1+1),i=>rc(c1+i%w,r1+Math.floor(i/w)),t);if(i<0)throw NA;return i+1;},
LEFT:a=>lr(a,1),RIGHT:a=>lr(a,0),LEN:a=>{if(bad(a,1,1))throw VL;return tT(ev(a[0])).length;},
DATE:a=>{if(bad(a,3,3))throw VL;const y=ia(a,0),m=ia(a,1),d=ia(a,2);if(y<1900||y>9999)throw NU;return ckS(Date.UTC(y,m-1,d)/864e5+25569);},
YEAR:a=>ymd(a,0),MONTH:a=>ymd(a,1),DAY:a=>ymd(a,2)};
const walk=(n,o)=>{if(n[0]===1)o.push(n[1]*1e6+n[2]);else if(n[0]===2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(c*1e6+r);}else for(const g of n[0]===8?n[2]:n[0]===6?[n[2]]:n[0]===7?[n[2],n[3]]:[])walk(g,o);};
const load=txt=>{C=new Map();F=[];
for(const line of txt.split('\n')){const t=line.indexOf('\t');if(t<0)continue;const ref=line.slice(0,t),ct=line.slice(t+1),c=cc(ref),r=+ref.slice(1),k=c*1e6+r;
if(ct[0]==='='){T=tok(ct.slice(1));P=0;C.set(k,{f:1,a:pC()});F.push([ref,c,r]);}
else C.set(k,{f:0,v:ct[0]==="'"?ct.slice(1):ct===TR?true:ct===FA?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct});}
const adj=new Map();for(const[,c,r]of F){const k=c*1e6+r,o=[];walk(C.get(k).a,o);adj.set(k,o.filter(x=>C.get(x)?.f));}
CIR=new Set();MO=new Map();
for(const[,c,r]of F){const s0=c*1e6+r,seen=new Set(),st=adj.get(s0).slice();while(st.length){const v=st.pop();if(v===s0){CIR.add(s0);break;}if(seen.has(v))continue;seen.add(v);st.push(...adj.get(v));}}};
const fmt=v=>{const t=ty(v);return v===null?'0':t<0?v.c:t===0?v===0?'0':''+v:t===2?v?TR:FA:JSON.stringify(v);};
const wr=(id,s)=>{const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',s);};
for(const id of fs.readdirSync(I).sort()){let txt;try{txt=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');}catch{continue;}
try{load(txt);const out=F.map(([ref,c,r])=>ref+'\t'+fmt(rc(c,r))).join('\n');wr(id,out?out+'\n':'');}catch{try{wr(id,'');}catch{}}}
