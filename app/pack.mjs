// The exchange format never includes settings, board edits, identities or a turn.
export function parsePack(text) {
  const data = JSON.parse(text);
  if (data?.format !== "pebble-phrases-1" || Object.keys(data).length !== 2 ||
      !Array.isArray(data.phrases) || !data.phrases.length || data.phrases.length > 24 ||
      data.phrases.some(s => typeof s !== "string" || !s.trim() || s.length > 220 ||
        /[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(s))) {
    throw Error("Invalid phrase pack");
  }
  return [...new Set(data.phrases.map(s=>s.trim()))];
}
export function packText(phrases) {
  const text = JSON.stringify({format:"pebble-phrases-1",phrases}, null, 2);
  parsePack(text);
  return text;
}
