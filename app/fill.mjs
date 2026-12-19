// Queue each four-connected pixel at most once. Compare with the original seed, not neighbours.
export function flood(data, w, h, x, y, hex) {
  const seed = y * w + x,
    src = data.slice(seed * 4, seed * 4 + 3),
    colour = hex
      .slice(1)
      .match(/../g)
      .map((s) => parseInt(s, 16));
  if (colour.every((v, i) => v === src[i])) return false;
  const seen = new Uint8Array(w * h),
    queue = new Int32Array(w * h);
  let end = 0;
  function visit(i) {
    if (seen[i]) return;
    seen[i] = 1;
    const j = i * 4;
    if (
      Math.abs(data[j] - src[0]) > 20 ||
      Math.abs(data[j + 1] - src[1]) > 20 ||
      Math.abs(data[j + 2] - src[2]) > 20
    )
      return;
    queue[end++] = i;
    data[j] = colour[0];
    data[j + 1] = colour[1];
    data[j + 2] = colour[2];
    data[j + 3] = 255;
  }
  visit(seed);
  for (let k = 0; k < end; k++) {
    const i = queue[k];
    if (i % w) visit(i - 1);
    if (i % w < w - 1) visit(i + 1);
    if (i >= w) visit(i - w);
    if (i < w * (h - 1)) visit(i + w);
  }
  return true;
}
