import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { usePrefs } from "./context/Prefs";
import { stopTransport } from "./lib/transport";
import { Segmented } from "./components/ui";
import { HomeView } from "./views/HomeView";
import { FretboardView } from "./views/FretboardView";
import { ChordsView } from "./views/ChordsView";
import { FormationView } from "./views/FormationView";
import { ScalesView } from "./views/ScalesView";
import { TheoryView } from "./views/TheoryView";
import { SongsView } from "./views/SongsView";
import { RiffsView } from "./views/RiffsView";
import { PracticeView } from "./views/PracticeView";

import { useCourse } from "./context/Course";
import { LessonView } from "./views/LessonView";
import { Icon, type IconName } from "./components/Icon";

const groups: [string, [string, string, IconName][]][] = [
  ["Aprender", [["/", "Mi curso", "course"], ["/practica", "Práctica", "practice"]]],
  ["Biblioteca", [["/teoria", "Teoría musical", "book"], ["/diapason", "Diapasón", "board"], ["/acordes", "Acordes", "chord"], ["/formacion", "Formar acordes", "layers"], ["/escalas", "Escalas", "scales"]]],
  ["Repertorio", [["/canciones", "Canciones", "songs"], ["/riffs", "Riffs", "riff"]]],
];

export function App() {
  const prefs = usePrefs();
  const { last, temporary } = useCourse();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const coursePage = pathname === "/" || pathname.startsWith("/curso/");
  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
    stopTransport();
    setOpen(false);
  }, [pathname]);

  return (
    <div className="shell" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <aside className="sidebar">
        <div className="brand-row">
          <Link to="/" className="brand" onClick={()=>setOpen(false)}>
            <svg width="36" height="40" viewBox="0 0 40 44" aria-hidden="true">
              <path fill="currentColor" d="M20 41C12 41-3 16 3 8 9 0 31 0 37 8 43 16 28 41 20 41"/>
              <path fill="none" stroke="#202220" strokeLinecap="round" strokeWidth="2.6" d="M12 14v5m5-9v15m6-12v16m5-15v6"/>
            </svg>Mástil
          </Link>
          <button type="button" className="mobile-menu" aria-label="Menú" aria-expanded={open} onClick={()=>setOpen(!open)}><Icon name={open?"close":"menu"} size={24}/></button>
        </div>
        <div className={open?"nav-body visible-menu":"nav-body"}>
          <nav onClick={()=>setOpen(false)}>
            {groups.map(([group,links])=><div key={group}>
              <div className="nav-label">{group}</div>
              {links.map(([path,label,icon])=><NavLink key={path} to={path} end={path==="/"} className={({isActive})=>isActive||path==="/"&&coursePage?"nav-link active":"nav-link"}>
                <Icon name={icon}/>{label}
              </NavLink>)}
            </div>)}
          </nav>
          <details className="settings">
            <summary><Icon name="sliders"/>Preferencias<Icon name="down" size={16}/></summary>
            <div className="space-y-3 px-2 pt-3 text-sm">
              <p>Nombre de las notas</p>
              <Segmented value={prefs.system} onChange={prefs.setSystem} options={[{id:"latin",label:"Do Re Mi"},{id:"cipher",label:"C D E"}]}/>
              <p>Alteraciones</p>
              <Segmented value={prefs.accidental} onChange={prefs.setAccidental} options={[{id:"auto", label:"Auto"},{id:"sharp",label:"♯"},{id:"flat",label:"♭"}]}/>
              <label className="flex gap-2"><input type="checkbox" checked={prefs.preview} onChange={e=>prefs.setPreview(e.target.checked)}/>Sonar al pulsar</label>
            </div>
          </details>
        </div>
      </aside>
      <main ref={mainRef}>
        <div className="content">
          <div className="topbar">
            {coursePage && pathname==="/" ? <h1>Mi curso</h1> :
              <Link className="back-link" to={!coursePage&&last?`/curso/${last.id}`:"/"}><Icon name="back" size={17}/>{!coursePage&&last?"Volver a la lección":"Mi curso"}</Link>}
            <div className="shortcuts">
              <NavLink to="/practica/afinador"><Icon name="tuner"/>Afinador</NavLink>
              <NavLink to="/practica/metronomo"><Icon name="tempo"/>Metrónomo</NavLink>
            </div>
          </div>
          {temporary && <p role="alert" className="mb-4 text-amber">El almacenamiento está bloqueado. Tu progreso solo durará esta sesión.</p>}
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/curso/:id" element={<LessonView />} />
            <Route path="/diapason" element={<FretboardView />} />
            <Route path="/acordes" element={<ChordsView />} />
            <Route path="/formacion" element={<FormationView />} />
            <Route path="/escalas" element={<ScalesView />} />
            <Route path="/teoria/:chapter?" element={<TheoryView />} />
            <Route path="/canciones/:id?" element={<SongsView />} />
            <Route path="/riffs/:id?" element={<RiffsView />} />
            <Route path="/practica/:tool?" element={<PracticeView key={pathname} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
