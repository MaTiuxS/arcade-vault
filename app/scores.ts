export type ScoreEntry = { game: string; score: number; name: string; at: number };

const SCORES_KEY = "av_scores";

export function getStoredScores(): ScoreEntry[] {
  try {
    return JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveScore(entry: Omit<ScoreEntry, "at">) {
  const all = getStoredScores();
  all.push({ ...entry, at: Date.now() });
  localStorage.setItem(SCORES_KEY, JSON.stringify(all));
}
