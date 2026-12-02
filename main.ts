// Evaluates the SPEC.md formula subset.
import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=o=>({e:o}),E=v=>v&&typeof v=='object',H=c=>{throw c};
const DV='#DIV/0!',VL='#VALUE!',RF='#REF!',NM='#NAME?',NA='#N/A',NU='#NUM!',CI='#CIRC!';
const NR=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/;
function N(v){if(E(v))throw v.e;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;const t=v.trim();if(!NR.test(t))H(VL);return +t.replace('%','')/100**t.includes('%');}
function T(v){if(E(v))throw v.e;if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15);}
function B(v){if(typeof v=='string'){const t=v.toLowerCase();return t=='true'?true:t=='false'?false:H(VL);}return N(v)!==0;}
function P(f){let i=0;const s=f,n=s.length;
const w=()=>{while(s[i]==' ')i++;};
const a=c=>c>='A'&&c<='Z'||c>='a'&&c<='z',d=c=>c>='0'&&c<='9';
function q(){const m=/^\$?([A-Za-z])\$?(\d+)/.exec(s.slice(i));if(!m)return null;i+=m[0].length;return[m[1].charCodeAt(0)%32-1,+m[2]];}
function A(){w();
if(s[i]=='-'){i++;return['m',A()];}
if(s[i]=='+'){i++;return A();}
let x;const c=s[i];
if(d(c)||c=='.'&&d(s[i+1])){const m=/^\d*\.?\d+/.exec(s.slice(i));i+=m[0].length;x=['n',+m[0]];}
else if(c=='"'){const m=/^"((?:""|[^"])*)"/.exec(s.slice(i));i+=m[0].length;x=['s',m[1].replace(/""/g,'"')];}
else if(c=='('){i++;x=C(0);w();s[i]==')'&&i++;}
else if(a(c)||c=='$'){const r=q();if(r){w();let g=null;if(s[i]==':'){i++;w();g=q();}x=g?['g',Math.min(r[0],g[0]),Math.min(r[1],g[1]),Math.max(r[0],g[0]),Math.max(r[1],g[1])]:['r',r[0],r[1]];}else{let o='';while(a(s[i])||d(s[i]))o+=s[i++];w();if(s[i]=='('){i++;const b=[];for(;;){w();if(s[i]==')')break;b.push(C(0));w();if(s[i]!=',')break;i++;}s[i]==')'&&i++;x=['f',o.toUpperCase(),b];}else{const u=o.toUpperCase();x=u=='TRUE'?['b',true]:u=='FALSE'?['b',false]:['?'];}}}
else return['?'];
for(w();s[i]=='%';w()){i++;x=['%',x];}
return x;}
function C(p){let x=A();for(;;){w();let o=s[i],k=0;if(o>='<'&&o<='>'){if(s[i+1]=='='||o=='<'&&s[i+1]=='>')o+=s[i+1];}else{k='&+-*/^'.indexOf(o)+1;if(!k)break;}if(k<p)break;i+=o.length;x=['o',o,x,C(k+1)];}return x;}
return C(0);}
function S(lines){const Y={},F=[];
for(const l of lines){if(!l)continue;const[f,q]=l.split('\t'),c=f.charCodeAt(0)-65,r=+f.slice(1),y=c*1000+r;
if(q[0]=='='){Y[y]=P(q.slice(1));F.push([y,f]);continue;}
Y[y]=q[0]=="'"?q.slice(1):q=='TRUE'?true:q=='FALSE'?false:+q==q?+q:q;}
const VS={};
function R(k){const v=Y[k];if(v==null)return null;if(!Array.isArray(v))return v;if(VS[k])return e(CI);VS[k]=1;let w;try{w=X(v)}catch(c){w=e(c)}delete VS[k];Y[k]=w;return w;}
function V(c,r){const v=R(c*1000+r);return E(v)?H(v.e):v;}
function K(v){return v===null?2:'nsb'.indexOf((typeof v)[0]);}
function Z(v){return[0,'',false][K(v)];}
function CP(o,l,r){l=l??Z(r);r=r??Z(l);const a=K(l),b=K(r);let c=a!=b?a<b?-1:1:a==0?l<r?-1:l>r?1:0:a==1?l.toLowerCase()<r.toLowerCase()?-1:l.toLowerCase()>r.toLowerCase()?1:0:l==r?0:l?1:-1;return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
function RT(n){return n[0]=='r'?[n[1],n[2],n[1],n[2]]:n[0]=='g'?[n[1],n[2],n[3],n[4]]:null;}
function LK(v,t,y){let p=-1,i=-1;for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++){i++;const z=R(c*1000+r);if(z===null||E(z)||K(z)!=K(v))continue;const q=CP(y==0?'=':y==1?'>':'<',z,v);if(q)return y==0?i:p;if(y)p=i;}return y==0?-1:p;}
function W(a,cb){for(const x of a){const t=RT(x);if(t){for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++)cb(R(c*1000+r));}else try{cb(X(x),1)}catch(c){cb(e(c),1)}}}
function AG(nm,a){let s=0,c=0,u=1/0,w=-1/0,r;
W(a,(v,f)=>{const y=f?N(v):v;if(E(y))H(y.e);if(typeof y=='number'){s+=y;c++;u=y<u?y:u;w=y>w?y:w;}});
if(nm=='SUM')r=s;else if(nm=='AVERAGE'){if(!c)H(DV);r=s/c;}else r=nm=='MIN'?c?u:0:c?w:0;if(!isFinite(r))H(NU);return r;}
function FN(nm,a){
const g=x=>~~N(X(x));
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX')return AG(nm,a);
if(nm=='COUNT'){let n=0;W(a,(v,f)=>{if(E(v))return;if(typeof v=='number')n++;else if(f&&typeof v=='boolean')n++;else if(f&&typeof v=='string'&&NR.test(v.trim()))n++;});return n;}
if(nm=='CONCAT'){let s='';W(a,v=>s+=T(v));return s;}
if(nm=='IF')return B(X(a[0]))?X(a[1]):a[2]?X(a[2]):false;
if(nm=='VLOOKUP'){const v=X(a[0]);if(v===null)H(NA);const t=RT(a[1]);if(!t)H(VL);const o=g(a[2]);let p=true;if(a[3])p=B(X(a[3]));if(o<1)H(VL);if(o>t[2]-t[0]+1)H(RF);const j=LK(v,[t[0],t[1],t[0],t[3]],p?1:0);if(j<0)H(NA);return V(t[0]+o-1,t[1]+j);}
if(nm=='INDEX'){const t=RT(a[0]);if(!t)H(VL);let r=g(a[1]),o;if(a.length==2){if(t[3]==t[1]&&t[2]>t[0]){o=r;r=1;}else o=1;}else o=g(a[2]);if(r<1||o<1)H(VL);if(r>t[3]-t[1]+1||o>t[2]-t[0]+1)H(RF);return V(t[0]+o-1,t[1]+r-1);}
if(nm=='MATCH'){const v=X(a[0]);if(v===null)H(NA);const t=RT(a[1]);if(!t)H(VL);const y=a[2]?Math.sign(g(a[2])):1;if(t[3]>t[1]&&t[2]>t[0])H(NA);const p=LK(v,t,y);if(p<0)H(NA);return p+1;}
if(nm=='LEFT'||nm=='RIGHT'){const t=T(X(a[0]));let n=1;if(a[1])n=g(a[1]);if(n<0)H(VL);return nm=='LEFT'?t.slice(0,n):n?t.slice(-n):'';}
if(nm=='LEN')return T(X(a[0])).length;
if(nm=='DATE'){const y=g(a[0]);if(y<1900||y>9999)H(NU);const s=(Date.UTC(y,g(a[1])-1,g(a[2]))+22091616e5)/864e5;if(s<61||s>2958465)H(NU);return s;}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){const s=g(a[0]);if(s<61||s>2958465)H(NU);const d=new Date((s-25569)*864e5);return nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
H(NM);}
function BN(o,a,b){const L=X(a),R=X(b);if(o=='&')return T(L)+T(R);if(o[1]||o>='<'&&o<='>')return CP(o,L,R);const x=N(L),y=N(R);let s=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?(y==0?H(DV):x/y):x==0&&y==0?H(NU):x==0&&y<0?H(DV):x**y;if(!isFinite(s))H(NU);return s;}
function X(n){if(!n)return null;const k=n[0];return 'nsb'.includes(k)?n[1]:k=='?'?H(NM):k=='r'?V(n[1],n[2]):k=='g'?H(VL):k=='m'?-N(X(n[1])):k=='%'?N(X(n[1]))/100:k=='o'?BN(n[1],n[2],n[3]):FN(n[1],n[2]);}
let o='';
for(const[y,f]of F){const v=R(y);o+=f+'\t'+(v==null?'0':typeof v=='boolean'?v?'TRUE':'FALSE':E(v)?v.e:JSON.stringify(v))+'\n';}
return o;}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const d of readdirSync(I)){mkdirSync(O+'/'+d,{recursive:true});writeFileSync(O+'/'+d+'/values.txt',S(readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n')));}
