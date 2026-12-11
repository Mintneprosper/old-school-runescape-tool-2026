// old-school-runescape-tool-2026 — state dump (m6bj-10ac31)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[m6bj-10ac31]", list.join(", ")));
// fwyr-e31a
