import { bodyLabel } from "./id.mjs";

export const steps = [
  ["Head","Throat","Chest","Stomach","Arms","Hands","Legs","Feet"],
  ["Hurts","Itchy","Tingly","Numb","Hot","Cold","Strange","Feels good"],
  ["A little","Quite a bit","A lot"]
];

export function bodyMessage([part, sense, level], lang) {
  if (part == null) return "";
  const place = steps[0][part];
  const feeling = steps[1][sense];
  if (lang === "id") return bodyLabel(place, feeling, level);
  const subject = "My " + place.toLowerCase();
  if (!feeling) return subject;
  const plural = part >= 4;
  if (sense === 0)
    return subject + (plural ? " hurt" : " hurts") +
      (level == null ? "" : " " + steps[2][level].toLowerCase()) + ".";
  const adjective = feeling === "Feels good" ? "good" : feeling.toLowerCase();
  const qualifier = level == null ? "" :
    (adjective === "good" ? ["a little bit ","pretty ","really "] : ["a little ","quite ","very "])[level];
  return subject + (plural ? " feel " : " feels ") + qualifier + adjective + ".";
}
