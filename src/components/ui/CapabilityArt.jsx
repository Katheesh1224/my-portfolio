import { useId } from 'react';
export default function CapabilityArt({ variant = 'interface' }) {
  const id = useId().replace(/:/g, '');
  const rotation = { interface: -9, services: 7, database: -6, cloud: 8, security: -9, practice: 5 }[variant] || 0;
  return <div className={`rx-capability-art rx-art-${variant}`} aria-hidden="true"><svg viewBox="0 0 440 340" fill="none">
    <defs><linearGradient id={`${id}-metal`} x1="60" y1="40" x2="400" y2="320"><stop stopColor="#fff" /><stop offset=".27" stopColor="#a8adb2" /><stop offset=".5" stopColor="#f5f5f5" /><stop offset=".7" stopColor="#555e66" /><stop offset="1" stopColor="#d4d8da" /></linearGradient><filter id={`${id}-shadow`}><feDropShadow dx="0" dy="17" stdDeviation="12" floodOpacity=".13" /></filter></defs>
    <g transform={`rotate(${rotation} 220 170)`} filter={`url(#${id}-shadow)`}>
      {variant === 'interface' || variant === 'practice' ? <><rect x="76" y="45" width="288" height="230" rx="15" fill="#101828" /><rect x="88" y="80" width="264" height="183" rx="5" fill="#e9e5d9" /><circle cx="96" cy="63" r="4" fill="#ee0621" /><circle cx="110" cy="63" r="4" fill="#7b8290" /><circle cx="124" cy="63" r="4" fill="#7b8290" /><path d="M88 80h132v90H88z" fill="#ee0621" /><circle cx="220" cy="171" r="64" fill="#1a1d24" /><path d="M220 107a64 64 0 0 1 0 128z" fill="#bfc4b8" /><path d="M250 202h80v61h-80z" fill="#ee0621" /><path d="M116 204h75m-75 16h45" stroke="#101828" strokeWidth="7" /></> : null}
      {variant === 'services' || variant === 'database' ? <>{[0, 1, 2].map(i => <g key={i} transform={`translate(0 ${i * 73})`}><path d="m220 22 138 57-138 57L82 79z" fill={i === 0 ? '#ee0621' : `url(#${id}-metal)`} /><path d="m82 79 138 57v30L82 108z" fill={i === 0 ? '#b4021c' : '#a0a5ab'} /><path d="m220 136 138-57v29l-138 58z" fill={i === 0 ? '#df0021' : '#747e87'} /></g>)}</> : null}
      {variant === 'cloud' || variant === 'security' ? <><circle cx="220" cy="166" r="113" stroke={`url(#${id}-metal)`} strokeWidth="41" /><circle cx="220" cy="166" r="65" fill="#101828" /><path d="m196 166 17 17 33-36" stroke="#ee0621" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><path d="m95 68 22 14m210 176 21 14" stroke="#ee0621" strokeWidth="18" /></> : null}
    </g></svg></div>;
}
