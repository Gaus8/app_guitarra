import { useState } from "react";

const body = "M21 140C21 66 76 25 137 61C175 83 189 55 223 72C264 91 262 188 223 208C189 225 175 197 137 219C76 255 21 214 21 140Z";
const strings = [0,1,2,3,4,5];
function Guitar() {
  return <g>
    <defs>
      <linearGradient id="spruce" x1="0" x2=".25" y2="1">
        <stop stopColor="#ffe1a0"/><stop offset=".52" stopColor="#efab51"/><stop offset="1" stopColor="#d67a35"/>
      </linearGradient>
      <pattern id="grain" width="85" height="13" patternUnits="userSpaceOnUse">
        <path d="M0 1h85M0 5q25 -2 62 0h23M0 9h85M12 11h30" fill="none" stroke="#713522" opacity=".24" strokeWidth=".65"/>
      </pattern>
    </defs>
    <path d={body} transform="translate(-5 9)" fill="#542a24" stroke="#251f1e" strokeWidth="4"/>
    <path d={body} transform="translate(-2 5)" fill="#8a4029"/>
    <path d={body} fill="url(#spruce)" stroke="#35211e" strokeWidth="5"/>
    <path d={body} fill="url(#grain)" stroke="#ffdfa0" strokeWidth="2"/>
    <path d="M99 140H22" stroke="#87522c"/>
    <path d="M146 180q33 5 45-21l16 2q12 44-43 37z" fill="#743523"/>
    {[39,36,32,29].map((r,i)=><circle key={r} cx="156" cy="140" r={r} fill={["#67351e","#fab964","#623322","#231d1c"][i]} stroke={i===1?"#40211d":"#f9c873"} strokeWidth={i===1?3:1} strokeDasharray={i===1?"2 2":undefined}/>)}
    <path d="M81 101q11 7 20 0v78q-10-7-20 0q10-39 0-78" fill="#3c241c"/>
    <path d="m96 117-2 46" stroke="#fff1c4" strokeWidth="3"/>
    <path d="M200 121 477 127v26l-277 6z" fill="#342422" stroke="#211b19" strokeWidth="3"/>
    {Array.from({length:19},(_,i)=>{
      const x=477-399*(1-2**(-(i+1)/12));
      const h=13+(477-x)*.022;
      return <g key={i}>
        <path d={`M${x} ${140-h}v${2*h}`} stroke="#d7aa7d" strokeWidth="1.4"/>
        {[3,5,7,9,12,15,17].includes(i+1)&&<circle cx={x+11-i*.37} cy="140" r="2.25" fill="#f7dfaf"/>}
      </g>;
    })}
    <path d="M477 126q10 0 18-8l67 3 7 19-7 19-67 3q-8-8-18-8z" fill="#532b23" stroke="#271b18" strokeWidth="3"/>
    <path d="M478 126v28" stroke="#ffe3af" strokeWidth="5"/>
    {strings.map(i=>{
      const x=504+22*(i<3?i:5-i);
      const y=i<3?129:151;
      return <g key={i}>
        <path d={`M${x} ${y}v${i<3?-16:16}`} stroke="#bd8954" strokeWidth="4"/>
        <rect x={x-6} y={i<3?106:165} width="12" height="9" rx="3" fill="#ffe4aa" stroke="#40291d"/>
        <circle cx={x} cy={y} r="4" fill="#e7bf88"/>
        <circle cx="90" cy={122+i*7.2} r="2.3" fill="#ffe1aa"/>
        <path d={`M90 ${122+i*7.2}L478 ${130+i*4}L${x} ${y}`} stroke="#ffedbf" strokeWidth={1.22-i*.12} fill="none"/>
      </g>;
    })}
  </g>;
}

export function Cover() {
  return <svg className="cover" viewBox="0 0 600 320" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#17494a"/><stop offset="1" stopColor="#549785"/></linearGradient>
      <linearGradient id="sun" x2="0" y2="1"><stop stopColor="#ffda8a"/><stop offset="1" stopColor="#ee7845"/></linearGradient>
      <filter id="noise"><feTurbulence baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/></filter>
    </defs>
    <path fill="url(#sky)" d="M0 0H600V320H0z"/>
    <circle cx="369" cy="173" r="133" fill="url(#sun)"/>
    {[148,171,194].map(r=><circle key={r} cx="369" cy="173" r={r} fill="none" stroke="#fae2ab" opacity=".22" strokeDasharray={r===171?"2 6":undefined}/>)}
    <path d="M0 178 90 119 156 155 212 129 288 197 342 160 405 195 544 100 600 126V320H0Z" fill="#608e77"/>
    <path d="M0 230 97 168 141 189 225 159 337 235 411 184 448 199 556 133 600 158V320H0Z" fill="#286363"/>
    <path d="M0 270Q71 203 145 210T305 250Q395 275 466 220T600 195V320H0Z" fill="#143e41"/>
    <path d="M0 301Q129 232 295 294Q405 325 471 265T600 218V320H0Z" fill="#102e31"/>
    {[ [72,93,6],[146,157,10],[205,57,9],[537,87,10],[486,225,8],[431,274,5],[575,145,4],[285,29,4],[151,42,3] ].map(([x,y,s])=><path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -1Q.06 -.05 .8 0Q.05 .05 0 1Q-.06 .05 -.8 0Q-.04 -.05 0 -1" fill="#ffe29d"/>)}
    <g transform="translate(109 176) rotate(-31) scale(.81)"><Guitar/></g>
    <path fill="#fff" filter="url(#noise)" opacity=".18" d="M0 0H600V320H0z"/>
  </svg>;
}

const parts = [
  ["Cuerpo", "La parte ancha que apoyas sobre el muslo. En una acústica funciona como caja de resonancia.", 57, 175],
  ["Puente", "Aquí se sujetan las cuerdas al cuerpo.", 93, 140],
  ["Boca", "Abertura de la caja acústica. Prueba a pulsar aquí. En una eléctrica puedes tocar sobre las pastillas.", 156, 140],
  ["Mástil", "El brazo largo de la guitarra. La superficie donde pisas las cuerdas se llama diapasón.", 289, 146],
  ["Trastes", "Barras de metal que dividen el diapasón. Pisa en el espacio justo antes de una barra.", 395, 132],
  ["Cejuela", "Guía las seis cuerdas y señala el comienzo del primer traste.", 478, 140],
  ["Clavijas", "Cada una enrolla una cuerda para ajustar su tensión y afinarla.", 548, 110],
] as const;

export function Anatomy() {
  const [active, select] = useState(0);
  return <div>
    <svg viewBox="0 27 595 223" className="mx-auto w-full max-w-xl" role="img" aria-label={`Guitarra acústica. Parte resaltada: ${parts[active][0]}`}>
      <Guitar/>
      {parts.map(([title,,x,y],i)=><g key={title} className="cursor-pointer" onClick={()=>select(i)}>
        <circle cx={x} cy={y} r="16" fill={i===active?"#ffbc55":"#142626"} stroke="#fff2d9" strokeWidth="2"/>
        <text x={x} y={y+6} fill={i===active?"#142626":"#fff2d9"} fontSize="18" textAnchor="middle">{i+1}</text>
      </g>)}
    </svg>
    <div className="flex flex-wrap justify-center gap-2">{parts.map(([name],i)=><button key={name} aria-pressed={i===active} onClick={()=>select(i)} className="choice">{i+1}. {name}</button>)}</div>
    <p aria-live="polite" className="mt-5 text-center text-sm"><b className="text-amber">{parts[active][0]}. </b>{parts[active][1]}</p>
  </div>;
}
