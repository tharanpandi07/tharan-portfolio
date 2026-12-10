import {useEffect,useState} from 'react';
export const useReducedMotion=()=>{const [r,s]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const f=()=>s(m.matches);m.addEventListener('change',f);return()=>m.removeEventListener('change',f)},[]);return r};
export const useIsMobile=(bp=820)=>{const [m,s]=useState(()=>innerWidth<bp);
  useEffect(()=>{const f=()=>s(innerWidth<bp);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[bp]);return m};
