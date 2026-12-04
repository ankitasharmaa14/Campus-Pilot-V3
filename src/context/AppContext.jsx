import React from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import {useSaved,initialAttendance,initialExpenses} from '../data.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('campusPilotUser');
    return localStorage.getItem('campusPilotLoggedIn') === 'true' && saved ? JSON.parse(saved) : null;
  });
  const [dark, setDark] = useState(() => localStorage.getItem('campusDark') === 'true');
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem('campusPilotNotes') || 'null') || [
    { id: 1, title: 'Frontend Engineering II', body: 'DOM manipulation, events, localStorage and responsive UI patterns.', color: 'purple' },
    { id: 2, title: 'Operating Systems', body: 'Processes, CPU scheduling, memory management and Linux commands.', color: 'green' },
    { id: 3, title: 'AI Algorithms', body: 'Search algorithms, heuristics, complexity and problem solving.', color: 'blue' },
    { id: 4, title: 'Discrete Mathematics', body: 'Graphs, relations, sets, logic and combinatorics.', color: 'orange' },
    { id: 5, title: 'Project Ideas', body: 'Campus navigation, productivity dashboards and student tools.', color: 'purple' },
    { id: 6, title: 'Quick Revision', body: 'Important formulas, shortcuts and exam reminders.', color: 'green' }
  ]);

  const [timetable,setTimetable]=useSaved('campusPilotClasses', [['AI','Foundations of AI Algorithms','09:00 — 10:00 · C-204','Prof. Mehta','blue','WED'],['FE','Frontend Engineering II','10:15 — 11:15 · F-12 Lab','Prof. Arora','purple','WED'],['OS','Operating System & Linux','12:00 — 13:00 · A-109','Dr. Singh','green','WED'],['DM','Discrete Mathematics','14:00 — 15:00 · B-301','Dr. Sharma','orange','WED']]);
  const [attendance,setAttendance]=useSaved('campusPilotAttendanceV3',initialAttendance);
  const [target,setTarget]=useSaved('campusPilotTargetV3',75);
  const [exams,setExams]=useSaved('campusPilotExamsV3',[]);
  const [focusSessions,setFocusSessions]=useSaved('campusPilotFocusV3',[]);
  const [cgpa,setCgpa]=useSaved('campusPilotCgpaV3','8.70');
  const [expenses,setExpenses]=useSaved('campusPilotExpenses',initialExpenses);
  const [timer,setTimer]=useState({remaining:1500,duration:1500,end:null});
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{if(!timer.end)return;const tick=()=>setNow(Date.now());tick();const id=setInterval(tick,250);return ()=>clearInterval(id)},[timer.end]);
  useEffect(()=>{if(timer.end&&now>=timer.end){setTimer(t=>({...t,remaining:0,end:null}));setFocusSessions(s=>[...s,{date:new Date().toLocaleDateString('en-CA'),minutes:timer.duration/60}])}},[now,timer.end,timer.duration,setFocusSessions]);
  const remaining=timer.end?Math.max(0,Math.ceil((timer.end-now)/1000)):timer.remaining;
  function toggleTimer(){const time=Date.now();setNow(time);setTimer(t=>t.end?{...t,remaining:Math.max(0,Math.ceil((t.end-time)/1000)),end:null}:{...t,remaining:t.remaining||t.duration,end:time+(t.remaining||t.duration)*1000})}
  function presetTimer(m){setTimer({remaining:m*60,duration:m*60,end:null})}
  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('campusDark', String(dark));
  }, [dark]);
  useEffect(() => localStorage.setItem('campusPilotNotes', JSON.stringify(notes)), [notes]);

  const value = useMemo(() => ({
    timetable,setTimetable,attendance,setAttendance,target,setTarget,exams,setExams,focusSessions,cgpa,setCgpa,expenses,setExpenses,remaining,timer,toggleTimer,presetTimer,
    user,
    login: account => { localStorage.setItem('campusPilotLoggedIn', 'true'); setUser(account); },
    logout: () => { localStorage.removeItem('campusPilotLoggedIn'); setUser(null); },
    dark,
    toggleTheme: () => setDark(current => !current),
    notes,
    addNote: note => setNotes(current => [{ ...note, id: Date.now(), color: 'purple' }, ...current]),
    updateNote: note => setNotes(current => current.map(item => item.id === note.id ? note : item)),
    removeNote: id => setNotes(current => current.filter(item => item.id !== id))
  }), [user, dark, notes,timetable,attendance,target,exams,focusSessions,cgpa,expenses,remaining,timer]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
