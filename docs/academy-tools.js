(function (global) {
  'use strict';
  const basePrice = Object.freeze([100, 1000, 310, 100, 0, 0, 0, 0, 0]);
  const maxMoney = 1000000, maxEntries = 1000;
  const roles = ['crew','helm','skipper','instructor','other'];
  const vessels = ['sail-monohull','sail-catamaran','motor','other'];
  const answerValues = ['yes','no','unknown'];
  const gates = ['certificate','radio','local','operator','recent','similar','navigation','crew','emergency'];
  function budget(amounts, learners) {
    if (!Array.isArray(amounts) || amounts.length !== basePrice.length ||
        amounts.some(v => typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > maxMoney) ||
        !Number.isInteger(learners) || learners < 1 || learners > 30) return null;
    const c = amounts.map(v=>Math.round(v*100));
    const course = c.slice(0,3).reduce((a,b)=>a+b,0);
    const extras = c.slice(3).reduce((a,b)=>a+b,0);
    return { course:course/100, extras:extras/100, perPerson:(course+extras)/100, group:(course+extras)*learners/100 };
  }
  function readiness(stage, answers) {
    if (!['beginner','training','qualified'].includes(stage) || !answers || gates.some(k=>!answerValues.includes(answers[k]))) return null;
    const gaps=gates.filter(k=>answers[k]!=='yes');
    if(stage==='beginner' || stage==='training') return { route:'learn',gaps };
    // A yes describes a self-reported fact, never a certification. Unknown is a gap.
    if(gaps.length) return { route:'practice',gaps };
    return {route:'review',gaps};
  }
  const cleanText=(v,max=120)=>typeof v==='string' && v.length<=max && !/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(v) ? v.trim():null;
  function validDate(v) {
    if(typeof v!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(v) || v<'1900-01-01' || v>'2100-12-31') return false;
    const d=new Date(v+'T00:00:00Z'); return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10)===v;
  }
  function cleanEntry(raw) {
    if (!raw || typeof raw!=='object' || Array.isArray(raw)) return null;
    const keys=['date','departure','arrival','vessel','role','nm','hours','night','notes','verified'];
    if(Object.keys(raw).some(k=>!keys.includes(k)))return null;
    const departure=cleanText(raw.departure),arrival=cleanText(raw.arrival),notes=cleanText(raw.notes,500);
    if(!validDate(raw.date) || departure===null || !departure || arrival===null || !arrival ||
       notes===null || !vessels.includes(raw.vessel) || !roles.includes(raw.role) ||
       !['self','confirmed'].includes(raw.verified) ||
       [raw.nm,raw.hours,raw.night].some(v=>typeof v!=='number'|| !Number.isFinite(v) || v<0) ||
       raw.nm>1000 || raw.hours>24 || raw.night>raw.hours || raw.hours===0 && raw.nm>0) return null;
    return {date:raw.date,departure,arrival,vessel:raw.vessel,role:raw.role,nm:Math.round(raw.nm*100)/100,
      hours:Math.round(raw.hours*100)/100,night:Math.round(raw.night*100)/100,notes,verified:raw.verified};
  }
  function importLog(text) {
    if(typeof text!=='string'||text.length>2e6)return null;
    try {
      const o=JSON.parse(text);
      if(!o || o.version!==1 || Object.keys(o).some(k=>!['version','entries'].includes(k)) || !Array.isArray(o.entries)||o.entries.length>maxEntries)return null;
      const clean=o.entries.map(cleanEntry); return clean.every(Boolean)?clean:null;
    } catch {return null;}
  }
  function summary(entries) {
    return entries.reduce((acc,e)=>({entries:acc.entries+1,nm:Math.round((acc.nm+e.nm)*100)/100,hours:Math.round((acc.hours+e.hours)*100)/100,night:Math.round((acc.night+e.night)*100)/100}),{entries:0,nm:0,hours:0,night:0});
  }
  const columns=['date','departure','arrival','vessel','role','nm','hours','night','notes','verified'];
  const csvCell=v=>{
    let s=String(v);
    // Spreadsheet formula prefixes may follow whitespace or invisible characters.
    if(/^[\s\uFEFF\u200B-\u200F]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  };
  function csv(entries) {return '\uFEFF'+[columns.join(','),...entries.map(e=>columns.map(k=>csvCell(e[k])).join(','))].join('\r\n')+'\r\n';}
  const api={basePrice,maxEntries,gates,budget,readiness,cleanEntry,importLog,summary,csv,roles,vessels};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(global)global.AcademyTools=api;
})(typeof window!=='undefined'?window:null);
