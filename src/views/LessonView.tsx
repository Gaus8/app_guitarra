import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useCourse } from "../context/Course";
import { course, units, numberLabel, type CourseLesson } from "../data/course";
import { Icon } from "../components/Icon";
import { Example } from "../components/Demo";
import { stopTransport } from "../lib/transport";

export function LessonView() {
  const {id} = useParams();
  const lesson = course.find(item=>item.id===id);
  if(!lesson) return <Navigate to="/" replace/>;
  return <Lesson key={id} item={lesson}/>;
}

function Lesson({item}:{item:CourseLesson}) {
  const {set, update, work, pending} = useCourse();
  const {id, moduleIndex, lessonIndex, question} = item;
  const {tasks, done, passed, notes} = work(id);
  const [prompt,correct,second,third,explanation] = question;
  const [selected,pick] = useState<string|null>(null);
  const [showTempo, setShowTempo] = useState(false);
  const [choices] = useState(()=>{
    const options = [second,third];
    options.splice(Math.floor(Math.random()*3),0,correct);
    return options;
  });
  useEffect(()=>{set(p=>({...p, last:id}));},[id,set]);
  const index = course.indexOf(item);
  const previous = course[index-1];
  const next = course[index+1];
  const ready = tasks.every(Boolean) && passed;
  const unit = units[moduleIndex];
  return <article className="lesson">
    <header>
      <div className="eyebrow"><span className="rule"/>Módulo {numberLabel(moduleIndex)} · {unit.title}</div>
      <h1>{item.title}</h1>
      <p className="text-lg text-muted">{item.goal}</p>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
        Lección {lessonIndex+1} de {unit.classes.length}
        <span className="duration"><Icon name="clock" size={16}/>{item.minutes} min</span>
        {done&&<span className="text-moss">✓ Completada</span>}
      </div>
    </header>
    <p className="my-6 max-w-prose text-[17px] leading-relaxed">{item.concept}</p>
    <section className="panel p-4 md:p-6"><Example demo={item.demo}/></section>
    {typeof item.demo==="object" && "chords" in item.demo && <>
      <button className="choice mt-3" aria-expanded={showTempo} onClick={()=>setShowTempo(!showTempo)}>
        <Icon name="tempo"/>{showTempo?"Cerrar metrónomo":"Practicar con metrónomo"}
      </button>
      {showTempo&&<section className="panel mt-3 p-5"><Example demo="pulse"/></section>}
    </>}
    <section className="my-8">
      <h2>Práctica paso a paso</h2>
      <p className="my-3 text-sm text-muted">Marca cada ejercicio cuando puedas hacerlo con tu guitarra.</p>
      {item.steps.map((text,i)=><label key={text} className="task">
        <input type="checkbox" checked={tasks[i]} onChange={()=>update(id,{tasks:tasks.map((v,j)=>j===i?!v:v),done:false})}/>
        <span>{text}</span>
      </label>)}
      <Link to={item.resource[1]} className="mt-4 inline-flex items-center gap-2 text-amber">{item.resource[0]} <Icon name="arrow" size={17}/></Link>
    </section>
    <section className="panel space-y-4 p-5 md:p-6">
      <div className="eyebrow">Comprueba lo aprendido</div>
      <h3 className="text-xl">{prompt}</h3>
      <div className="flex flex-wrap gap-2">
        {choices.map(choice=><button key={choice} className="choice" aria-pressed={passed?choice===correct:selected===choice} disabled={passed} onClick={()=>{
          pick(choice);
          if(choice===correct)update(id,{passed:true});
        }}>{choice}</button>)}
      </div>
      <div aria-live="polite">
        {(passed||selected)&&<p className="text-sm leading-relaxed"><strong className={passed?"text-moss":"text-amber"}>{passed?"¡Correcto! ":"Inténtalo de nuevo. "}</strong>{explanation}</p>}
      </div>
      {passed&&<button className="text-sm text-muted underline" onClick={()=>{pick(null);update(id,{passed:false,done:false});}}>Repetir pregunta</button>}
    </section>
    <details className="my-6">
      <summary className="flex cursor-pointer items-center gap-2 text-muted"><Icon name="pen" size={16}/> Mis apuntes {notes?"· Guardados":""}<Icon name="down" size={16}/></summary>
      <textarea aria-label="Mis apuntes" className="mt-3 w-full rounded-xl border border-white/15 bg-panel p-4" rows={4} placeholder="¿Qué salió bien? ¿Qué quieres repetir mañana?" value={notes} onChange={e=>update(id,{notes:e.target.value})}/>
    </details>
    <footer className="border-t border-white/10 pt-6">
      <div aria-live="polite" className="mb-4 text-sm text-muted">
        {done?<span className="text-moss">{!pending.length?"¡Curso completado! Ya puedes repasar cualquier módulo.":unit.classes.every(l=>work(l.id).done)?"¡Módulo completado!":"¡Lección completada!"}</span>:ready?"Ya puedes completar esta lección.":`${tasks.filter(Boolean).length} de 3 ejercicios · ${passed?"Pregunta resuelta":"Responde la pregunta para completar la lección."}`}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link className="back-link" to={previous?"/curso/"+previous.id:"/"}><Icon name="back" size={16}/>{previous?"Anterior":"Mi curso"}</Link>
        {!done?<button disabled={!ready} className="cta" onClick={()=>{stopTransport();setShowTempo(false);update(id,{done:true});}}><Icon name="check"/>Completar lección</button>:
          <Link className="cta" to={next&&pending.length?"/curso/"+next.id:"/"}>{next&&pending.length?"Siguiente lección":"Ver mi curso"}<Icon name="arrow" size={16}/></Link>}
      </div>
    </footer>
  </article>;
}
