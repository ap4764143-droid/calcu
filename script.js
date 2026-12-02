/*
 * ANSH CALC — JavaScript
 * Created by Ansh Pandey
 *
 * This file contains the calculator logic:
 * 1. Navigation between the four modules
 * 2. Scientific calculator and calculation history
 * 3. Matrix operations
 * 4. Statistics and linear regression
 * 5. Unit conversion
 *
 * The calculations run in the user's browser. No server is required.
 */

// Helper: get an HTML element by its id.
const $ = (id) => document.getElementById(id);
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));
document.querySelectorAll('.module').forEach(x=>x.classList.toggle('hidden',x.id!==b.dataset.tab));}));
// Format numeric results to a readable precision and avoid long floating-point tails.
const fmt = (number) => {
    if (!Number.isFinite(number)) return String(number);
    return Number(number.toPrecision(11)).toString();
};
let expression='';
function factorial(n){if(!Number.isInteger(n)||n<0||n>170)throw Error('Factorial requires an integer from 0 to 170');
let r=1;
for(let i=2;i<=n;i++)r*=i;return r}
// Evaluate a scientific expression entered by the user.
// Supported functions include trigonometry (degrees), logarithms,
// square root, absolute value, powers, constants and factorial.
function calculate(s){
 if(!s.trim())return 0;
 if(!/^[0-9+\-*/().,!%^ a-zA-Z_]+$/.test(s))throw Error('Invalid characters');
 let t=s.replace(/\s+/g,'').replace(/\^/g,'**').replace(/\bpi\b/gi,'Math.PI').replace(/\be\b/g,'Math.E');
 t=t.replace(/\b(sin|cos|tan|asin|acos|atan|sqrt|log|ln|abs)\(/g,(_,f)=>({sin:'Math.sin',cos:'Math.cos',tan:'Math.tan',asin:'Math.asin',acos:'Math.acos',atan:'Math.atan',sqrt:'Math.sqrt',log:'Math.log10',ln:'Math.log',abs:'Math.abs'}[f])+'(');
 t=t.replace(/Math\.(sin|cos|tan)\(([^()]*)\)/g,(_,f,v)=>`Math.${f}((${v})*Math.PI/180)`);
 t=t.replace(/Math\.(asin|acos|atan)\(([^()]*)\)/g,(_,f,v)=>`(Math.${f}(${v})*180/Math.PI)`);
 // Convert postfix factorial, including simple numeric or parenthesized operands.
 while(/(\d+(?:\.\d+)?|\([^()]*\))!/.test(t))t=t.replace(/(\d+(?:\.\d+)?|\([^()]*\))!/g,(_,v)=>`factorial(${v})`);
 if(/[a-df-hj-km-z]/i.test(t.replace(/Math|factorial/gi,'')))throw Error('Unknown function or symbol');
 const value=Function('Math','factorial','"use strict";return ('+t+')')(Math,factorial);
 if(typeof value!=='number'||Number.isNaN(value))throw Error('Expression could not be evaluated');
 return value;
}
function renderCalc(){ $('expr').textContent=expression||'Ready';try{$('calcResult').textContent=fmt(calculate(expression))}catch{$('calcResult').textContent=expression?'…':'0'}}
function addHistory(a,b){const h=$('history');
if(h.querySelector('.note'))h.innerHTML='';
const d=document.createElement('div');d.className='history-item';
const sm=document.createElement('small');sm.textContent=a;
const bb=document.createElement('b');bb.textContent='= '+b;d.append(sm,bb);h.prepend(d);
while(h.children.length>12)h.lastChild.remove()}
$('keys').addEventListener('click',e=>{const b=e.target.closest('button');
if(!b)return;
if(b.dataset.action==='clear')expression='';else if(b.dataset.action==='del')expression=expression.slice(0,-1);else if(b.dataset.action==='equals'){try{const r=fmt(calculate(expression));addHistory(expression,r);
$('expr').textContent=expression+' =';expression=r;
$('calcResult').textContent=r;return}catch(err){$('calcResult').textContent=err.message;return}}else expression+=b.dataset.v;renderCalc()});
document.addEventListener('keydown',e=>{if(!['calc'].includes(document.querySelector('.tab.active')?.dataset.tab)||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;
if(/^[0-9+\-*/().]$/.test(e.key)){expression+=e.key;renderCalc()}else if(e.key==='Backspace'){expression=expression.slice(0,-1);renderCalc()}else if(e.key==='Enter'){try{let r=fmt(calculate(expression));addHistory(expression,r);expression=r;renderCalc()}catch(err){$('calcResult').textContent=err.message}}else if(e.key==='Escape'){expression='';renderCalc()}});
$('clearHistory').onclick=()=>{$('history').innerHTML='<div class="note">Your calculations will appear here.</div>'};

// ------------------------------------------------------------
// MATRIX MODULE
// Creates matrices and performs common matrix operations.
// ------------------------------------------------------------
function makeMatrix(id,n,identity=false){const el=$(id);el.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;el.innerHTML='';
for(let i=0;i<n*n;i++){const inp=document.createElement('input');inp.type='number';inp.step='any';inp.value=identity?(Math.floor(i/n)===i%n?1:0):0;inp.setAttribute('aria-label',`matrix ${id==='matA'?'A':'B'} cell ${i+1}`);el.append(inp)}}
function readMatrix(id,n){return [...$(id).querySelectorAll('input')].map(x=>{const v=Number(x.value);
if(!Number.isFinite(v))throw Error('Enter valid matrix values');return v}).reduce((a,v,i)=>{if(i%n===0)a.push([]);a[a.length-1].push(v);return a},[])}
// Calculate a square matrix determinant using Gaussian elimination
// with partial pivoting to improve numerical stability.
function det(m){const n=m.length,a=m.map(r=>r.slice());
let d=1;
for(let i=0;i<n;i++){let p=i;
for(let r=i+1;r<n;r++)if(Math.abs(a[r][i])>Math.abs(a[p][i]))p=r;
if(Math.abs(a[p][i])<1e-12)return 0;
if(p!==i){[a[p],a[i]]=[a[i],a[p]];d*=-1}

const pivot=a[i][i];d*=pivot;
for(let r=i+1;r<n;r++){const f=a[r][i]/pivot;
for(let c=i+1;c<n;c++)a[r][c]-=f*a[i][c]}}return d}
// Find a matrix inverse using Gauss-Jordan elimination.
// A singular matrix does not have an inverse, so an error is shown.
function inverse(m){const n=m.length,a=m.map((r,i)=>[...r,...r.map((_,j)=>i===j?1:0)]);
for(let i=0;i<n;i++){let p=i;
for(let r=i+1;r<n;r++)if(Math.abs(a[r][i])>Math.abs(a[p][i]))p=r;
if(Math.abs(a[p][i])<1e-12)throw Error('Matrix is singular; inverse does not exist');[a[i],a[p]]=[a[p],a[i]];
let v=a[i][i];a[i]=a[i].map(x=>x/v);
for(let r=0;r<n;r++)if(r!==i){v=a[r][i];a[r]=a[r].map((x,c)=>x-v*a[i][c])}}return a.map(r=>r.slice(n))}
function transpose(m){return m[0].map((_,i)=>m.map(r=>r[i]))}
function showMatrix(m){return `<div class="matrix-output" style="grid-template-columns:repeat(${m[0].length},minmax(40px,1fr))">${m.flat().map(v=>`<span>${fmt(v)}</span>`).join('')}</div>`}
function updateMatrices(){const n=+$('msize').value;makeMatrix('matA',n);makeMatrix('matB',n);
$('matrixBCard').classList.toggle('hidden',['detA','invA','transA'].includes($('mop').value))}
$('buildMatrices').onclick=updateMatrices;
$('msize').onchange=updateMatrices;
$('mop').onchange=()=>$('matrixBCard').classList.toggle('hidden',['detA','invA','transA'].includes($('mop').value));updateMatrices();
$('identity').onclick=()=>makeMatrix('matA',+$('msize').value,true);
$('clearMatrices').onclick=()=>{makeMatrix('matA',+$('msize').value);makeMatrix('matB',+$('msize').value);
$('matrixResult').textContent='Matrices cleared.'};
$('runMatrix').onclick=()=>{try{const n=+$('msize').value,A=readMatrix('matA',n),B=readMatrix('matB',n),op=$('mop').value;
let out;
if(op==='add'||op==='sub')out=A.map((r,i)=>r.map((v,j)=>op==='add'?v+B[i][j]:v-B[i][j]));
if(op==='mul')out=A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
if(op==='detA')out=det(A);
if(op==='invA')out=inverse(A);
if(op==='transA')out=transpose(A);
$('matrixResult').innerHTML=typeof out==='number'?`<strong>Determinant:</strong> ${fmt(out)}`:showMatrix(out)}catch(e){$('matrixResult').textContent=e.message}};

// ------------------------------------------------------------
// STATISTICS MODULE
// Calculates descriptive statistics and linear regression.
// ------------------------------------------------------------
// Convert comma-, space- or newline-separated input into numbers.
function parseNums(s){const a=s.trim().split(/[,\s;]+/).filter(Boolean).map(Number);
if(!a.length||a.some(x=>!Number.isFinite(x)))throw Error('Enter one or more valid numbers');return a}
$('sampleData').onclick=()=>{$('dataset').value='12, 15, 18, 18, 20, 22, 25';
$('xydata').value='1,2; 2,4; 3,5; 4,8'};
$('analyze').onclick=()=>{try{const a=parseNums($('dataset').value),s=[...a].sort((x,y)=>x-y),n=a.length,mean=a.reduce((x,y)=>x+y,0)/n,med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,counts=new Map();a.forEach(x=>counts.set(x,(counts.get(x)||0)+1));
const maxCount=Math.max(...counts.values()),modes=[...counts].filter(x=>x[1]===maxCount&&maxCount>1).map(x=>x[0]);
const variance=a.reduce((v,x)=>v+(x-mean)**2,0)/(n-($('varianceType').value==='sample'?1:0));
const items=[['Count',n],['Mean',mean],['Median',med],['Mode',modes.length?modes.join(', '):'No mode'],['Minimum',s[0]],['Maximum',s[n-1]],['Range',s[n-1]-s[0]],['Variance',variance],['Std. deviation',Math.sqrt(variance)]];
$('statsResult').innerHTML='<div class="stats-grid">'+items.map(([k,v])=>`<div class="stat"><small>${k}</small><b>${typeof v==='number'?fmt(v):v}</b></div>`).join('')+'</div><p class="note">Sorted data: ${s.map(fmt).join(', ')}</p>'}catch(e){$('statsResult').textContent=e.message}};
$('regress').onclick=()=>{try{const pairs=$('xydata').value.split(';').filter(Boolean).map(p=>p.split(',').map(Number));
if(pairs.length<2||pairs.some(p=>p.length!==2||p.some(x=>!Number.isFinite(x))))throw Error('Enter at least two valid x,y pairs');
const n=pairs.length,sx=pairs.reduce((s,p)=>s+p[0],0),sy=pairs.reduce((s,p)=>s+p[1],0),sxx=pairs.reduce((s,p)=>s+p[0]**2,0),syy=pairs.reduce((s,p)=>s+p[1]**2,0),sxy=pairs.reduce((s,p)=>s+p[0]*p[1],0),den=n*sxx-sx*sx;
if(Math.abs(den)<1e-12)throw Error('Regression requires different x values');
const slope=(n*sxy-sx*sy)/den,intercept=(sy-slope*sx)/n,r=(n*sxy-sx*sy)/Math.sqrt(den*(n*syy-sy*sy));
$('regResult').innerHTML=`<strong>Best-fit line:</strong> y = ${fmt(slope)}x ${intercept<0?'−':'+'} ${fmt(Math.abs(intercept))}<br>Correlation coefficient (r): ${fmt(r)}<br>R²: ${fmt(r*r)}`}catch(e){$('regResult').textContent=e.message}};

// ------------------------------------------------------------
// UNIT CONVERTER MODULE
// Converts values using standard conversion factors.
// Temperature uses dedicated formulas because it is not a ratio.
// ------------------------------------------------------------
const units={
length:{Meter:1,Kilometer:1000,Centimeter:.01,Millimeter:.001,Mile:1609.344,Yard:.9144,Foot:.3048,Inch:.0254},
mass:{Kilogram:1,Gram:.001,Milligram:.000001,Tonne:1000,Pound:.45359237,Ounce:.028349523125},
area:{'Square meter':1,'Square kilometer':1e6,'Square centimeter':.0001,Hectare:10000,Acre:4046.8564224,'Square foot':.09290304},
volume:{'Cubic meter':1000,Liter:1,Milliliter:.001,'US gallon':3.785411784,'US cup':.2365882365},
speed:{'Meter/second':1,'Kilometer/hour':1/3.6,'Mile/hour':.44704,'Foot/second':.3048,Knot:.514444},
time:{Second:1,Millisecond:.001,Minute:60,Hour:3600,Day:86400,Week:604800},
data:{Byte:1, Kilobyte:1000,Megabyte:1e6,Gigabyte:1e9,Terabyte:1e12,'Kibibyte (KiB)':1024,'Mebibyte (MiB)':1048576,'Gibibyte (GiB)':1073741824}
};
function fillUnits(){const c=$('category').value,opts=c==='temperature'?['Celsius','Fahrenheit','Kelvin']:Object.keys(units[c]);
$('fromUnit').innerHTML=opts.map(x=>`<option>${x}</option>`).join('');
$('toUnit').innerHTML=opts.map(x=>`<option>${x}</option>`).join('');
if(opts.length>1)$('toUnit').selectedIndex=1;convert()}
// Convert the entered value from the selected source unit to target unit.
function convert(){const c=$('category').value,from=$('fromUnit').value,to=$('toUnit').value,v=Number($('convertValue').value);
if(!Number.isFinite(v)){$('convertResult').textContent='Enter a value';return}

let out;
if(c==='temperature'){let k=from==='Celsius'?v+273.15:from==='Fahrenheit'?(v-32)*5/9+273.15:v;
if(to==='Celsius')out=k-273.15;else if(to==='Fahrenheit')out=(k-273.15)*9/5+32;else out=k}else out=v*units[c][from]/units[c][to];
$('convertResult').textContent=fmt(out)+' '+to}
$('category').onchange=fillUnits;['fromUnit','toUnit','convertValue'].forEach(id=>$(id).addEventListener('input',convert));
$('swapUnits').onclick=()=>{const a=$('fromUnit'),b=$('toUnit'),x=a.value;a.value=b.value;b.value=x;convert()};fillUnits();