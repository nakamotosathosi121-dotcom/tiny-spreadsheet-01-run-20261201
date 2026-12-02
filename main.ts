import*as fs from"node:fs";
const[e0,e1,e2,e3,e4,e5,e6]=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(e=>({e}));
const tN=v=>v===+v,tS=v=>v+""===v,tB=v=>v===true||v===false;
const F=v=>v?.e!=null;
const H=x=>isFinite(x)?x:e5;
const I=/^ *([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/;
const J=v=>tN(v)?v:v==null?0:F(v)?v:tB(v)?+v:(m=I.exec(v))?m[4]?+m[1]/100:+m[1]:e1;
const K=v=>tS(v)?v:v==null?"":F(v)?v:tB(v)?v?"TRUE":"FALSE":""+(+v.toPrecision(15));
const L=v=>tB(v)?v:F(v)?v:v==null?false:tN(v)?!!v:((v=v.toUpperCase())=="TRUE")||v=="FALSE"?v=="TRUE":e1;
const M=v=>tN(v)?0:tS(v)?1:2;
const N=(a,b)=>{a??=tN(b)?0:tS(b)?"":false;b??=tN(a)?0:tS(a)?"":false;let x=M(a);if(x!=M(b))return x<M(b)?-1:1;x==1&&(a=a.toLowerCase(),b=b.toLowerCase());return a<b?-1:a>b?1:0};
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),]))/y;
let S,T,AT,CI,m,v,x,c,t,p,y;
const op=o=>S[T]?.[0]=="o"&&S[T][1]==o;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function U(src){S=[];let a=0;src=src.trim();while(a<src.length){R.lastIndex=a;if(!(m=R.exec(src)))throw 0;a=R.lastIndex;S.push(m[1]?["l",+m[1]]:m[2]?["l",m[2].slice(1,-1).replaceAll('""','"')]:m[3]?["r",m[3].replaceAll("$","")]:m[4]?["w",m[4].toUpperCase()]:["o",m[5]])}T=0;return L0()}
function W(){let q=S[T++],e;if(q[0]=="l")return q;if(q[0]=="r"){let s=q[1].split(":");if(s.length==1)return["r",...cc(s[0])];let a=cc(s[0]),b=cc(s[1]);return["g",Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(q[0]=="w"){if(op("(")){T++;let A=[];while(!op(")")){A.push(L0());if(op(","))T++}T++;return["f",q[1],A]}return q[1]=="TRUE"||q[1]=="FALSE"?["l",q[1]=="TRUE"]:["n",q[1]]}return(e=L0(),T++,e)}
function X(){let a;if(op("-")||op("+"))a=["u",S[T++][1],X()];else a=W();while(op("%"))T++,a=["p",0,a];return a}
const L0=(l=0)=>{if(l>4)return X();let a=L0(l+1),o=["=<><><=>=","&","+-","*/","^"][l];while(S[T]?.[0]=="o"&&o.includes(S[T][1]))a=["b",S[T++][1],a,L0(l+1)];return a};
function ae(c,r){let z=AT.get(r*32+c);if(!z||!z.f)return z?z.v:null;if(CI.has(z))return e6;if(z.v==null)z.v=af(z.a)??0;return z.v}
const ag=n=>n[0]=="g"?n:n[0]=="r"?["g",n[1],n[2],n[1],n[2]]:null;
const ah=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(ae(c,r));return o};
function ai(A){let o=[];for(let a of A){let q=ag(a);if(q)for(v of ah(q)){if(F(v))return v;tN(v)&&o.push(v)}else if(F(v=J(af(a))))return v;else o.push(v)}return o}
function aj(v,L,t){let f=-1;for(let k=0;k<L.length;k++){let x=L[k];if(x==null||F(x)||M(x)-M(v))continue;let d=N(x,v);if(d==0&&t==0)return k;if(t&&t*d>0)break;if(t)f=k}return f}
const ak=v=>F(v)?v:Math.trunc(v);
const w2=f=>A=>(x=ai(A),F(x)?x:f(x));
const FNS={
SUM:w2(x=>H(x.reduce((a,b)=>a+b,0))),
AVERAGE:w2(x=>x.length?H(x.reduce((a,b)=>a+b,0)/x.length):e0),
MIN:w2(x=>x.length?Math.min(...x):0),
MAX:w2(x=>x.length?Math.max(...x):0),
COUNT:A=>{let n=0;for(let a of A){let q=ag(a);if(q)n+=ah(q).filter(tN).length;else if(tN(v=af(a))||tB(v))n++;else if(tS(v)&&tN(J(v)))n++}return n},
IF:A=>A.length<2||A.length>3?e1:(c=L(af(A[0])),F(c)?c:c?af(A[1]):A.length==3?af(A[2]):false),
VLOOKUP:A=>{if(A.length<3||A.length>4)return e1;let v=af(A[0]);if(F(v))return v;if(v==null)return e4;let q=ag(A[1]);if(!q)return e1;let col=ak(J(af(A[2])));if(F(col))return col;let ap=A.length==4?L(af(A[3])):true;if(F(ap))return ap;if(col<1)return e1;if(col>q[3]-q[1]+1)return e2;let k=aj(v,ah(["g",q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return e4;return ae(q[1]+col-1,q[2]+k)},
INDEX:A=>{if(A.length<2||A.length>3)return e1;let q=ag(A[0]);if(!q)return e1;let row=ak(J(af(A[1])));if(F(row))return row;let col=1;if(A.length==3){col=ak(J(af(A[2])));if(F(col))return col}else if(q[2]==q[4]&&q[3]>q[1])col=row,row=1;if(row<1||col<1)return e1;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return e2;return ae(q[1]+col-1,q[2]+row-1)},
MATCH:A=>{if(A.length<2||A.length>3)return e1;let v=af(A[0]);if(F(v))return v;if(v==null)return e4;let q=ag(A[1]);if(!q)return e1;let t=1;if(A.length==3){t=ak(J(af(A[2])));if(F(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return e4;let k=aj(v,ah(q),t);return k<0?e4:k+1},
CONCAT:A=>{let s="";for(let a of A){let q=ag(a);for(let v of q?ah(q):[af(a)]){if(F(y=K(v)))return y;s+=y}}return s},
LEFT:A=>al(A,true),
RIGHT:A=>al(A,false),
LEN:A=>A.length-1?e1:(t=K(af(A[0])),F(t)?t:t.length),
DATE:A=>{if(A.length-3)return e1;p=A.map(a=>ak(J(af(a))));x=p.find(F);if(x)return x;let[y,m,d]=p;if(y<1900||y>9999)return e5;let s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s>=61&&s<=2958465?s:e5},
YEAR:A=>am(A,0),
MONTH:A=>am(A,1),
DAY:A=>am(A,2),
};
function al(A,l){if(A.length<1||A.length>2)return e1;let t=K(af(A[0]));if(F(t))return t;let n=A.length==2?ak(J(af(A[1]))):1;if(F(n))return n;if(n<0)return e1;return l?t.slice(0,n):n==0?"":t.slice(-n)}
function am(A,k){if(A.length-1)return e1;let n=J(af(A[0]));if(F(n))return n;if((n=Math.floor(n))<61||n>2958465)return e5;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function af(n){let k=n[0];return k=="l"?n[1]:k=="r"?ae(n[1],n[2]):k=="g"?e1:k=="n"?e3:k=="f"?(FNS[n[1]]||(()=>e3))(n[2]):k=="b"?an(n[1],af(n[2]),af(n[3])):k=="u"?(v=af(n[2]),n[1]=="+"?v:(x=J(v),F(x)?x:-x||0)):(x=J(af(n[2])),F(x)?x:x/100)}
function an(o,a,b){
if(o=="&")return F(x=K(a))?x:F(y=K(b))?y:x+y;
if("<=>=".includes(o[0])){if(F(a))return a;if(F(b))return b;let d=N(a,b);return o=="="?d==0:o=="<>"?d!=0:o=="<"?d<0:o==">"?d>0:o=="<="?d<=0:d>=0}
if(F(x=J(a)))return x;if(F(y=J(b)))return y;
return o=="+"?H(x+y):o=="-"?H(x-y):o=="*"?H(x*y):o=="/"?y?H(x/y):e0:x?H(Math.pow(x,y)):y?y<0?e0:0:e5}
function ao(n,S,R){let k=n[0];k=="r"?S.push(n):k=="g"?R.push(n):(k=="b"?[n[2],n[3]]:k=="f"?n[2]:k=="u"||k=="p"?[n[2]]:[]).forEach(a=>ao(a,S,R))}
function ap(cells){
AT=new Map();let fm=[];
for(let x of cells){let s=x.content,f=s[0]=="=";x.f=f;if(f){x.a=U(s.slice(1));fm.push(x)}else x.v=s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;AT.set(x.r*32+x.c,x)}
for(let f of fm){let S=[],R=[];ao(f.a,S,R);f.d=[];for(let s of S){let g=AT.get(s[2]*32+s[1]);g&&g.f&&f.d.push(g)}for(let q of R)for(let g of fm)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])f.d.push(g)}
CI=new Set();
for(let f of fm){let u=new Set([f]),z=[...f.d];while(z.length){let w=z.pop();w==f?CI.add(f):u.has(w)||(u.add(w),z.push(...w.d))}}
}
const ar=v=>F(v)?v.e:tB(v)?v?"TRUE":"FALSE":tS(v)?JSON.stringify(v):v==null?"0":String(v||0);
const{MAKEFUN_INPUT_DIR:a="/input",MAKEFUN_OUTPUT_DIR:b="/output"}=process.env;
for(let id of fs.readdirSync(a)){let cells=[];for(let ln of fs.readFileSync(a+"/"+id+"/workbook.txt","utf8").split("\n")){if(!ln)continue;let p=ln.split("\t");cells.push({ref:p[0],c:p[0].charCodeAt(0)-64,r:+p[0].slice(1),content:p[1]})}ap(cells);fs.mkdirSync(b+"/"+id,{recursive:true});fs.writeFileSync(b+"/"+id+"/values.txt",cells.map(x=>x.f?x.ref+"\t"+ar(ae(x.c,x.r))+"\n":"").join(""))}
