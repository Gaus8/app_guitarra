const paths = {
  book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  course: "M2 8l10-5 10 5-10 5z M6 10v6q6 5 12 0v-6 M22 8v8",
  board: "M3 6h18v12H3z M3 10h18M3 14h18M8 6v12m7-12v12",
  chord: "M5 3v18M12 3v18M19 3v18M3 6h18M3 12h18M3 18h18 M5 8a1 1 0 1 0 .01 0M12 14a1 1 0 1 0 .01 0M19 8a1 1 0 1 0 .01 0",
  layers: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
  scales: "M3 20v-3m5 3v-7m5 7V9m5 11V5m-4 0h4v4",
  songs: "M9 18V6l12-3v12M9 10l12-3M9 18a3.5 2.8 0 1 0 0 .1M21 15a3.5 2.8 0 1 0 0 .1",
  riff: "M2 12h3l2-7 4 15 3-17 3 14 2-5h3",
  practice: "M12 3a9 9 0 1 0 .01 0M12 7a5 5 0 1 0 .01 0M12 12l8-8",
  tuner: "M7 3v8a5 5 0 0 0 10 0V3M12 16v5M10 21h4",
  tempo: "M4 21 10 3h4l6 18z M12 16l8-10M7 16h10",
  down: "m6 9 6 6 6-6",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  back: "M20 12H4m6-6-6 6 6 6",
  clock: "M12 3a9 9 0 1 0 .01 0M12 7v5l3 2",
  check: "m5 12 4 4L19 6",
  menu: "M3 5h18M3 12h18M3 19h18",
  close: "m6 6 12 12M6 18 18 6",
  play: "M7 4v16l12-8z",
  sound: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14",
  sliders: "M3 6h6m4 0h8M3 17h10m4 0h4M9 4h4v4H9zM13 15h4v4h-4z",
  star: "m12 2 2.7 6.5L22 10l-5.5 4.8L18 22l-6-4-6 4 1.5-7.2L2 10l7.3-1.5z",
  pen: "M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4",
};
export type IconName = keyof typeof paths;
export function Icon({ name, size = 19 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={name === "play" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={paths[name]} /></svg>;
}
