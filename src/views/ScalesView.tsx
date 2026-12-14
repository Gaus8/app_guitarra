import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Fretboard } from "../components/Fretboard";
import { Button, Field, PageHeader, RootPicker, Segmented } from "../components/ui";
import { usePrefs } from "../context/Prefs";
import { SCALES, noteName, playMidi, scaleById, ensureAudio, pluck } from "../lib/api";
import { later, stopTransport } from "../lib/transport";
import { BOXES } from "../lib/fret";

const BOXABLE = new Set(["pentMin", "pentMaj", "blues", "minor", "major"]);

export function ScalesView() {
  const prefs = usePrefs();
  const [params, setParams] = useSearchParams();
  const rootRaw = Number(params.get("r") ?? "9");
  const root = rootRaw >= 0 && rootRaw < 12 ? rootRaw : 9;
  const scaleId = scaleById(params.get("s") ?? "") ? (params.get("s") as string) : "pentMin";
  const box = params.get("box") ?? "all";
  const [labels, setLabels] = useState<"nota" | "grado">("nota");
  const scale = scaleById(scaleId)!;
  const [bpm, setBpm] = useState(72);
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    stopTransport();
    setActive(null);
  }, [root, scaleId, box]);

  function listen() {
    stopTransport();
    if (active !== null) {
      setActive(null);
      return;
    }
    const ctx = ensureAudio();
    if (!ctx) return;
    const start = ctx.currentTime + 0.08;
    const beat = 60 / bpm;
    const run = [...scale.intervals, 12, ...[...scale.intervals].reverse()];
    run.forEach((step, i) => {
      pluck(48 + root + step, start + beat * i, beat * 1.2);
      later(80 + beat * i * 1000, () => setActive((root + step) % 12));
    });
    later(80 + beat * run.length * 1000, () => setActive(null));
  }
  const relativeShift = scaleId === "minor" || scaleId === "pentMin" ? 3 : 9;
  const showRelative = ["major", "minor", "pentMaj", "pentMin"].includes(scaleId);

  function update(next: { r?: number; s?: string; box?: string }) {
    setParams({
      r: String(next.r ?? root),
      s: next.s ?? scaleId,
      box: next.box ?? box,
    });
  }

  return (
    <div>
      <PageHeader
        kicker="Escalas"
        title="Explora las escalas"
        lede="La tónica es la nota de referencia. Elige una escala y pulsa sus notas en el mástil. Las cajas te ayudan a practicar en una zona más pequeña."
      />
      <div className="mb-5 space-y-4">
        <Field label="Tónica">
          <RootPicker value={root} onChange={(pc) => update({ r: pc })} naming={prefs.naming} />
        </Field>
        <div className="flex flex-wrap gap-1.5">
          {SCALES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => update({ s: item.id, box: "all" })}
              className={`rounded-full px-3 py-1.5 text-sm ${item.id === scaleId ? "bg-amber text-paper-ink" : "bg-white/5"}`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Segmented<"nota" | "grado">
            value={labels}
            onChange={setLabels}
            options={[
              { id: "nota", label: "Notas" },
              { id: "grado", label: "Grados" },
            ]}
          />
          {BOXABLE.has(scaleId) ? (
            <Segmented value={box} onChange={(id) => update({ box: id })} options={BOXES.map((item) => ({ id: item.id, label: item.name }))} />
          ) : null}
        </div>
      </div>
      <article className="mb-5 max-w-3xl">
        <p className="font-serif text-3xl">
          {noteName(root, prefs.naming)} {scale.name.toLowerCase()}
        </p>
        <p className="mt-2 text-sm text-amber">{scale.formula}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{scale.use}</p>
        <p className="mt-3 text-sm">
          {scale.intervals.map((interval) => (
            <button key={interval} type="button" onClick={() => {
              stopTransport();
              setActive(null);
              playMidi(48 + root + interval);
            }} className={`mr-2 mb-1 rounded-full px-3 py-2 ${active === (root + interval) % 12 ? "bg-amber text-paper-ink" : "bg-white/5"}`}>
              {noteName((root + interval) % 12, prefs.naming)}
            </button>
          ))}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Button variant="primary" onClick={listen}>{active === null ? "Escuchar subida y bajada" : "Parar"}</Button>
          <label className="flex items-center gap-3 text-sm">{bpm} BPM
            <input type="range" min={40} max={150} value={bpm} disabled={active !== null} onChange={e => setBpm(+e.target.value)}/>
          </label>
        </div>
        {showRelative ? (
          <p className="mt-3 text-sm text-muted">
            Relativa: {noteName((root + relativeShift) % 12, prefs.naming)} {scaleId === "major" || scaleId === "pentMaj" ? "menor" : "mayor"}. Mismas notas, otra tónica.
          </p>
        ) : null}
      </article>
      <Fretboard
        naming={prefs.naming}
        root={root}
        intervals={scale.intervals}
        spotlight={active}
        box={box}
        labels={labels}
        onNote={(note) => {
          stopTransport();
          setActive(null);
          if (prefs.preview) playMidi(note.midi);
        }}
      />
      {scaleId === "pentMin" ? (
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          La caja 1 pone la tónica en la 6ª cuerda y ocupa cuatro trastes. En La empieza en el 5. En Mi, en el aire. Las otras cajas son la misma escala, más arriba, para no vivir en un solo dibujo.
        </p>
      ) : null}
    </div>
  );
}
