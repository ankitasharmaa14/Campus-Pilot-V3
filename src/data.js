import {useState,useEffect} from 'react';
export function useSaved(key,fallback){const [value,setValue]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}});useEffect(()=>{localStorage.setItem(key,JSON.stringify(value))},[key,value]);return [value,setValue]}
export const initialAttendance=[{id:1,name:'Frontend Engineering II',att:18,total:20},{id:2,name:'Operating Systems',att:15,total:19},{id:3,name:'Discrete Mathematics',att:16,total:20},{id:4,name:'AI Algorithms',att:17,total:20}];
export const initialExpenses=[{category:'Food',amount:1860,icon:'🍔'},{category:'Transport',amount:920,icon:'🚌'},{category:'Study',amount:800,icon:'📚'},{category:'Entertainment',amount:700,icon:'🎮'}];
export const pct=(a,t)=>t?Math.round(a/t*1000)/10:0;
export const attendanceAdvice=(a,t,target)=>a/t>=target?`Can miss ${Math.max(0,Math.floor(a/target-t+1e-9))} classes`:`Attend next ${Math.ceil((target*t-a)/(1-target)-1e-9)} classes`;
