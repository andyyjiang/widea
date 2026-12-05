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

const ADJ = ['Phantom', 'Majestic', 'Sneaky', 'Golden', 'Cardinal', 'Midnight', 'Anxious', 'Royal', 'Tactical', 'Humble'];
const NOUN = ['Flusher', 'Plunger', 'Squatter', 'Deuce Lord', 'Throne Sitter', 'Paper Bandit', 'Bowl Whisperer', 'Stall Ranger'];
export const genHandle = () => ADJ[(Math.random() * ADJ.length) | 0] + ' ' + NOUN[(Math.random() * NOUN.length) | 0];
