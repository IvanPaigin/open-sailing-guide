function quote(values){
 if(values.length!==7 || values.some(x=>!Number.isFinite(x)||x<0||x>10000000)||!Number.isInteger(values[6])||values[6]<1||values[6]>1000) return null;
 const cents=values.map(x=>Math.round(x*100));
 const cost=cents.slice(0,5).reduce((a,b)=>a+b,0);
 return [cost/100,Math.round(cost/values[6])/100,(cost+cents[5])/100];
}
if(typeof module!=='undefined') module.exports=quote;
if(typeof document!=='undefined'){
 const format=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency:'EUR'});
 function draw(){
 const all=[...document.querySelectorAll('fieldset')].map(box=>{
 const fields=[...box.querySelectorAll('input')];
 const result=fields.every(x=>x.validity.valid)?quote(fields.map(x=>x.valueAsNumber)):null;
 box.querySelectorAll('output').forEach((el,i)=>el.textContent=result?format.format(result[i]):'—');
 return result;
 });
 const [a,b]=all;
 const diff=document.querySelector('#diff');
 diff.textContent=a&&b?format.format(Math.abs(a[0]-b[0]))+(a[0]===b[0]?'':' · '+(a[0]<b[0]?'A':'B')):diff.dataset.invalid;
 }
 document.addEventListener('input',draw);
 document.addEventListener('reset',()=>setTimeout(draw,0));
 document.querySelector('form').addEventListener('submit',e=>e.preventDefault());
 draw();
}
