import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { course, units } from "../data/course";

interface Work {
  tasks: boolean[];
  passed: boolean;
  done: boolean;
  notes: string;
}
interface Progress {
  last?: string;
  records: Record<string, Work>;
}
const KEY = "mastil-course-v1";
const empty: Work = { tasks: [false, false, false], passed: false, done: false, notes: "" };

function read(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved?.records && typeof saved.records === "object") return saved;
  } catch { /* El curso también funciona sin almacenamiento. */ }
  return { records: {} };
}

function useProgress() {
  const [progress, set] = useState(read);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(progress)); }
    catch { setTemporary(true); }
  }, [progress]);
  function update(id: string, patch: Partial<Work>) {
    set(p => ({ ...p, records: { ...p.records, [id]: { ...(p.records[id] ?? empty), ...patch } } }));
  }
  const work = (id: string) => progress.records[id] ?? empty;
  const pending = course.filter(item => !work(item.id).done);
  const last = course.find(item => item.id === progress.last);
  const current = last && !work(last.id).done ? last : pending[0] ?? course[0];
  const finished = units.filter(unit => unit.classes.every(item => work(item.id).done)).length;
  return { work, update, current, last, pending, finished, temporary, set };
}
const Context = createContext<ReturnType<typeof useProgress> | null>(null);

export function CourseProvider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useProgress()}>{children}</Context.Provider>;
}
export function useCourse() {
  const value = useContext(Context);
  if (!value) throw new Error("Falta CourseProvider");
  return value;
}
