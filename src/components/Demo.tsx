import { useState } from "react";
import type { Demo } from "../data/course";
import { Metronome, StrumTrainer, Tuner } from "../views/PracticeView";
import { Anatomy } from "./Guitar";
import { Icon } from "./Icon";
import { ChordDiagram } from "./ChordDiagram";
import { OPEN_MIDI, STRING_NAME, ensureAudio, findVoicing, labelChord, noteName, playMidi, pluck, strumFrets } from "../lib/api";
import { later, stopTransport } from "../lib/transport";

export function Example({ demo }: { demo: Demo }) {
  switch(demo) {
    case "anatomy": return <Anatomy/>;
    case "strings": return <Strings/>;
    case "tuner": return <Tuner/>;
    case "pulse": return <Metronome/>;
    case "strum": return <StrumTrainer/>;
    case "ear": return <Ear/>;
    case "staff": return <Staff/>;
  }
  if ("string" in demo) return <Tablature line={demo.string} frets={demo.frets}/>;
  return <>
    <div className="flex flex-wrap justify-center gap-3">
      {demo.chords.map(symbol=>{
        const shape = findVoicing(symbol);
        if (!shape) return null;
        return <button key={symbol} className="w-32 rounded-xl bg-paper p-2 text-paper-ink hover:bg-white" onClick={()=>strumFrets(shape.frets)}>
          <span className="flex items-center justify-center gap-2 font-semibold"><Icon name="sound" size={15}/>{symbol} · {labelChord(symbol,{system:"latin"})}</span>
          <ChordDiagram voicing={shape} small label={shape.frets.map((f,i)=>`Cuerda ${6-i}, ${f<0?"omitir":f===0?"al aire":"traste "+f+", dedo "+shape.fingers[i]}`).join(". ")}/>
        </button>;
      })}
    </div>
    <p className="mt-4 text-center text-sm text-muted">Pulsa para escuchar · Izquierda 6.ª · Derecha 1.ª · ○ al aire · × omitir</p>
    <p className="mt-1 text-center text-sm text-muted">1 índice · 2 medio · 3 anular · 4 meñique</p>
  </>;
}

function Strings() {
  const [selected, choose] = useState(-1);
  return <>
    <p className="mb-3 text-sm text-muted">Pulsa cada cuerda para escucharla, de la más gruesa a la más fina.</p>
    {OPEN_MIDI.map((midi,i)=><button className="flex w-full items-center gap-4 py-2 text-sm hover:text-amber aria-pressed:text-amber" aria-pressed={i===selected} key={midi} onClick={()=>{choose(i); playMidi(midi);}}>
      {6-i}.ª <span className="h-px flex-1 rounded bg-current" style={{height:5-i*.8}}/><span className="w-28 text-left">{STRING_NAME[i]} · {noteName(midi%12,{system:"cipher"})}</span><Icon name="sound" size={16}/>
    </button>)}
  </>;
}

function Tablature({ line, frets }: { line: number; frets: number[] }) {
  const [index, setIndex] = useState(-1);
  const [bpm, setBpm] = useState(60);
  const base = OPEN_MIDI[6-line];
  function toggle(){
    stopTransport();
    if(index!==-1) { setIndex(-1); return; }
    const ctx = ensureAudio();
    if (!ctx) return;
    const step = 60/bpm;
    const start = ctx.currentTime+.05;
    frets.forEach((f,i)=>{
      pluck(base+f,start+i*step,step);
      later(50+i*step*1000,()=>setIndex(i));
    });
    later(50+frets.length*step*1000,()=>setIndex(-1));
  }
  return <div>
    <p className="mb-4 text-sm text-muted">Cuerda {line}.ª · Cada número indica el traste. Pulsa un número para oír su nota.</p>
    {[1,2,3,4,5,6].map(n=><div className="flex items-center text-sm" key={n}>
      <span className="w-7 text-muted">{n}.ª</span>
      <div className="relative flex flex-1 items-center justify-around py-2">
        <span className="absolute inset-x-0 bg-white/35" style={{height:.7+n*.25}}/>
        {line===n&&frets.map((f,i)=><button className={`z-10 grid h-8 w-7 place-items-center rounded-lg font-medium ${i===index?"bg-amber text-paper-ink":"bg-panel-2 text-amber"}`} key={i} onClick={()=>{stopTransport();setIndex(-1);playMidi(base+f);}}>{f}</button>)}
      </div>
    </div>)}
    <div className="mt-4 flex flex-wrap items-center gap-4">
      <button className="choice" onClick={toggle}>{index===-1?"Escuchar secuencia":"Parar"}</button>
      <label className="flex items-center gap-2 text-sm">{bpm} BPM<input className="w-28" type="range" min="40" max="120" disabled={index!==-1} value={bpm} onChange={e=>setBpm(+e.target.value)}/></label>
    </div>
  </div>;
}

function Staff(){
  const [hide, setHide] = useState(false);
  const notes = ["Si","Do","Re","Mi","Fa"];
  return <div>
    <svg className="mx-auto max-w-lg" viewBox="0 0 320 104" role="img" aria-label="Pentagrama con cinco negras ascendentes desde la línea central">
      {[0,1,2,3,4].map(i=><path key={i} d={`M5 ${28+i*12}H315`} stroke="#aca99f"/>)}
      <path d="M34 69C18 60 40 42 48 60C55 81 15 88 14 61C12 43 51 31 38 7C19 22 43 70 40 86C38 100 22 94 28 86" fill="none" stroke="currentColor" strokeWidth="3"/>
      {notes.map((name,i)=><g key={name} transform={`translate(${84+i*51} ${52-i*6})`}>
        <ellipse rx="8" ry="5.5" transform="rotate(-18)" fill="#ffc667"/><path d="M-7 0v33" stroke="#ffc667" strokeWidth="2"/>
        {!hide&&<text y={48+i*6} fontSize="12" textAnchor="middle" fill="currentColor">{name}</text>}
      </g>)}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {notes.map((name,i)=><button className="choice" key={name} onClick={()=>playMidi([59,60,62,64,65][i])}>{hide?i+1:name}</button>)}
      <button className="choice" onClick={()=>setHide(!hide)}>{hide?"Mostrar":"Ocultar"} nombres</button>
    </div>
  </div>;
}

const jumps = ["Tercera menor","Tercera mayor","Quinta justa"];
function newPair() {
  return { root: 48 + Math.floor(Math.random()*12), interval: Math.floor(Math.random()*3) };
}
function Ear() {
  const [pair,setPair] = useState(newPair);
  const [results, setResults] = useState<boolean[]>([]);
  const [picked,pick] = useState<number|null>(null);
  const [heard,setHeard] = useState(false);
  function play(){
    stopTransport();
    const ctx = ensureAudio();
    if(!ctx) return;
    pluck(pair.root,ctx.currentTime,.65);
    pluck(pair.root+[3,4,7][pair.interval],ctx.currentTime+.75,1);
    setHeard(true);
  }
  return <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <button className="choice" onClick={play}><Icon name="sound"/>{heard?"Volver a escuchar":"Escuchar dos notas"}</button>
      <span className="text-sm text-muted">{results.length} de 5 intentos · {results.filter(Boolean).length} aciertos</span>
    </div>
    <div className="flex flex-wrap gap-2">{jumps.map((jump,i)=><button key={jump} className="choice" disabled={!heard||picked!==null} onClick={()=>{pick(i);setResults([...results,i===pair.interval]);}}>{jump}</button>)}</div>
    {picked!==null&&<div aria-live="polite" className="flex flex-wrap items-center gap-4">
      <p>{picked===pair.interval?"¡Bien!":"Era otra distancia."} {jumps[pair.interval]} · {[3,4,7][pair.interval]} semitonos.</p>
      <button className="text-amber" onClick={()=>{stopTransport();setPair(newPair());pick(null);setHeard(false);if(results.length===5)setResults([]);}}>{results.length===5?"Nueva ronda":"Siguiente par"} →</button>
    </div>}
  </div>;
}
