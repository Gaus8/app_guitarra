// Compare equal-length windows so long wavelengths aren't penalized.
// Take the earliest strong local maximum to avoid octave errors.
export function correlate(buffer: Float32Array, rate: number) {
  const end = Math.min(Math.floor(rate / 68), Math.floor(buffer.length / 2));
  const size = buffer.length - end;
  let energy = 0;
  for (let i = 0; i < size; i += 2) energy += buffer[i] ** 2;
  if (energy / size < 0.00004) return -1;
  const scores = new Float32Array(end + 1);
  let best = 0;
  const start = Math.floor(rate / 510);
  for (let lag = start; lag <= end; lag++) {
    let product = 0;
    let shifted = 0;
    for (let i = 0; i < size; i += 2) {
      const sample = buffer[i + lag];
      product += buffer[i] * sample;
      shifted += sample * sample;
    }
    scores[lag] = product / Math.sqrt(energy * shifted || 1);
    best = Math.max(best, scores[lag]);
  }
  for (let lag = start + 1; lag < end; lag++) {
    const a = scores[lag - 1], b = scores[lag], c = scores[lag + 1];
    if (b > Math.max(0.72, best * 0.94) && b > a && b >= c) {
      return rate / (lag + (a - c) / (2 * (a - 2*b + c)));
    }
  }
  return -1;
}
