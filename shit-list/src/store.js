// Local persistence for the prototype. Swap these two functions for Supabase calls
// (row-level security: ratings + lists readable only by their owner) when there's a backend.
const KEY = 'shitlist:v1';
const blank = () => ({ campus: null, email: null, handle: null, ratings: {}, lists: [] });

export function load() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && typeof v === 'object' ? { ...blank(), ...v } : blank(); }
  catch { return blank(); }
}
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep going in memory */ }
}

export const genHandle = () => 'User ' + String((Math.random() * 10000) | 0).padStart(4, '0');
