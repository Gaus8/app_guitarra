import { useState } from "react";
import { Link } from "react-router-dom";
import { usePrefs } from "../context/Prefs";
import { useCourse } from "../context/Course";
import { course, numberLabel, units } from "../data/course";
import { TOPICS } from "../data";
import { Cover } from "../components/Guitar";
import { ChordDiagram } from "../components/ChordDiagram";
import { Icon } from "../components/Icon";
import { findVoicing, labelChord, strumFrets } from "../lib/api";

const daily = ["Em","Am","E","G","C","D","A","Dm","F","G7","Cmaj7","E7"];

export function HomeView() {
  const { pending, current, last, work, finished } = useCourse();
  const prefs = usePrefs();
  const [expanded, expand] = useState(current.moduleIndex);
  const done = course.length - pending.length;
  const percent = Math.round(100 * done / course.length);
  const day = new Date();
  const symbol = daily[Math.floor(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate()) / 86400000) % daily.length];
  const chord = findVoicing(symbol)!;
  return (
    <>
      <section className="hero">
        <Cover/>
        <div className="hero-copy">
          <div className="eyebrow"><span className="rule"/>{pending.length ? `Módulo ${numberLabel(current.moduleIndex)}  ·  Lección ${numberLabel(current.lessonIndex)}` : "Curso completado"}</div>
          <h2>{pending.length ? current.title : "¡Terminaste el curso!"}</h2>
          <p>{pending.length ? current.goal : "Vuelve a tus apuntes, repasa las lecciones y elige tu próxima canción."}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to={`/curso/${current.id}`} className="cta"><Icon name="play" size={16}/>{!pending.length?"Repasar curso":last?.id===current.id?"Continuar lección":done?"Siguiente lección":"Empezar lección"}</Link>
            {!!pending.length && <span className="duration"><Icon name="clock" size={16}/>{current.minutes} min</span>}
          </div>
        </div>
      </section>
      <div className="dashboard">
        <section>
          <div className="section-head">
            <h2>Plan de estudio</h2>
            <span>{units.length} módulos · {course.length} lecciones</span>
          </div>
          <div className="space-y-3">
            {units.map((unit,i)=>{
              const show = expanded === i;
              const count = unit.classes.filter(item=>work(item.id).done).length;
              return <article key={unit.title} className="panel module">
                <button className="module-header" aria-expanded={show} onClick={()=>expand(show?-1:i)}>
                  <span className={count===unit.classes.length?"unit-number passed":"unit-number"}>{count===unit.classes.length?<Icon name="check"/>:numberLabel(i)}</span>
                  <strong>{unit.title}</strong>
                  <span className="counter">{count}/{unit.classes.length}</span>
                  <Icon name="down" size={17}/>
                </button>
                {show && unit.classes.map(item=>{
                  const complete = work(item.id).done;
                  const active = pending.length && item.id===current.id;
                  return <Link to={`/curso/${item.id}`} className={`lesson-row ${active?"now":""}`} key={item.id}>
                    <span className={`status ${complete?"passed":""}`}>{complete?<Icon name="check" size={14}/>:active?<Icon name="play" size={11}/>:null}</span>
                    <span>{item.title}</span><span className="duration">{item.minutes} min</span>
                  </Link>;
                })}
              </article>;
            })}
          </div>
          <details className="panel mt-5 p-5">
            <summary className="cursor-pointer">Lista de repaso · {TOPICS.filter(t=>prefs.studied[t.id]).length}/{TOPICS.length}</summary>
            <p className="mt-3 text-sm text-muted">Marca los temas que quieras llevar por separado del progreso del curso.</p>
            {TOPICS.map(t=><div className="mt-4 flex gap-3 text-sm" key={t.id}><input aria-label={t.label} type="checkbox" checked={!!prefs.studied[t.id]} onChange={()=>prefs.toggleStudied(t.id)}/><Link className="hover:text-amber" to={t.to}>{t.label}</Link></div>)}
          </details>
        </section>
        <aside className="space-y-5">
          <section className="panel progress-card">
            <h2>Tu progreso</h2>
            <div className="flex items-center gap-5">
              <div className="ring" style={{background:`conic-gradient(var(--color-amber) ${percent}%, #393b38 0)`}}><span>{percent}%</span></div>
              <div className="space-y-2 text-sm text-muted"><p><strong>{done} de {course.length}</strong> lecciones</p><p><strong>{finished} de {units.length}</strong> módulos</p></div>
            </div>
            <p className="mt-5 border-t border-white/10 pt-4 text-sm text-muted">{done===0?"Empieza con una lección al día. Repite los ejercicios a tu ritmo.":pending.length?`Te quedan ${pending.length} ${pending.length===1?"lección":"lecciones"}. Retoma el curso cuando quieras.`:"¡Completaste los ocho módulos!"}</p>
          </section>
          <section className="panel daily">
            <div className="flex items-center justify-between"><h2>Acorde del día</h2><Icon name="songs"/></div>
            <div className="my-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-serif text-4xl">{labelChord(symbol,{ system:"latin" })}</p>
                <p className="mt-1 text-sm text-muted">{symbol}</p>
                <button className="mt-4 flex items-center gap-2 text-sm text-amber" onClick={()=>strumFrets(chord.frets)}><Icon name="sound" size={16}/>Escuchar</button>
              </div>
              <div className="w-28 rounded-xl bg-paper p-1"><ChordDiagram voicing={chord} label={symbol} small/></div>
            </div>
            <Link className="back-link border-t border-white/10 pt-4" to={`/acordes?r=${chord.rootPc}&q=${chord.quality}`}>Ver digitación <Icon name="arrow" size={16}/></Link>
          </section>
          <p className="px-2 text-xs leading-relaxed text-muted">El progreso y los apuntes se guardan en este navegador.</p>
        </aside>
      </div>
    </>
  );
}
