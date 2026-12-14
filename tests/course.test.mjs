import test from "node:test";
import assert from "node:assert/strict";
import { course, units } from "../src/data/course.ts";
import { LESSONS } from "../src/data/study.ts";
import { SONGS } from "../src/data/songs.ts";
import { RIFFS } from "../src/data/riffs.ts";
import { findVoicing, scaleById, OPEN_MIDI, selfTest, midiToFreq } from "../src/lib/music.js";
import { correlate } from "../src/lib/pitch.ts";

test("Cada lección tiene una URL única, tres ejercicios y tres opciones distintas", () => {
  assert.equal(units.length, 8);
  assert.equal(course.length, 40);
  assert.equal(new Set(course.map(item => item.id)).size, course.length);
  for (const lesson of course) {
    assert.match(lesson.id, /^[a-z0-9-]+$/);
    assert.equal(lesson.steps.length, 3);
    assert.equal(lesson.question.length, 5);
    assert.equal(new Set(lesson.question.slice(1,4)).size, 3);
    assert.ok(lesson.minutes > 0 && [...lesson.steps, ...lesson.question].every(Boolean));
    const { demo } = lesson;
    if (demo.chords) for (const name of demo.chords) assert.ok(findVoicing(name), name);
    if (demo.frets) {
      assert.ok(demo.string >= 1 && demo.string <= 6);
      assert.ok(demo.frets.every(f => f >= 0 && f <= 24));
    }
  }
});

test("Las lecciones apuntan a recursos existentes", () => {
  for (const { resource: [,path] } of course) {
    const { pathname, searchParams } = new URL(path, "http://localhost");
    const [,route,id] = pathname.split("/");
    switch(route) {
      case "teoria": assert.ok(LESSONS.some(x => x.id === id), path); break;
      case "canciones": assert.ok(!id || SONGS.some(x => x.id === id), path); break;
      case "riffs": assert.ok(RIFFS.some(x => x.id === id), path); break;
      case "escalas": assert.ok(scaleById(searchParams.get("s")), path); break;
      case "acordes": assert.ok(+searchParams.get("r") < 12 && ["maj","min"].includes(searchParams.get("q")), path); break;
      default: assert.ok(["/practica/metronomo","/diapason","/formacion"].includes(path), path);
    }
  }
});

test("El diccionario admite nombres latinos y conserva las digitaciones", () => {
  assert.deepEqual(selfTest(), []);
  for (const [name,symbol] of [["Mi menor","Em"],["La mayor","A"],["Sol","G"],["Fa♯m7","F#m7"],["Sib","Bb"]]) {
    assert.ok(findVoicing(symbol));
    assert.deepEqual(findVoicing(name),findVoicing(symbol));
  }
});

test("El afinador detecta las seis cuerdas con armónicos y rechaza silencio", () => {
  assert.equal(correlate(new Float32Array(4096),48000), -1);
  for (const rate of [44100,48000]) {
    for (const midi of OPEN_MIDI) {
      for (const offset of [-0.25,0,0.3]) {
        const hz = midiToFreq(midi+offset);
        const samples = Float32Array.from({length:4096},(_,i) => {
          const angle = 2*Math.PI*hz*i/rate;
          return 0.3*Math.sin(angle) + 0.1*Math.sin(2*angle);
        });
        const cents = 1200*Math.log2(correlate(samples,rate)/hz);
        assert.ok(Math.abs(cents)<2, `${hz} Hz a ${rate} Hz, error de ${cents} cents`);
      }
    }
  }
});
