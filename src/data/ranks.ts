/**
 * The 18 ranks of the app's Elo ladder, copied from ~/sandipani/src/lib/rating.ts
 * (the app's source of truth): name, the Elo where it starts, and the gem's
 * colour, its lighter outline (`ink`) and its deep shade.
 */
export type Rank = { id: string; name: string; min: number; color: string; ink: string; shade: string };

export const RANKS: Rank[] = [
  { id: 'coal', name: 'Coal', min: 0, color: '#4A4A4A', ink: '#D2CED9', shade: '#3A3A3A' },
  { id: 'iron', name: 'Iron', min: 100, color: '#8A9099', ink: '#C9D0DA', shade: '#4F555E' },
  { id: 'gold', name: 'Gold', min: 200, color: '#E2A623', ink: '#F6CB63', shade: '#8A5A00' },
  { id: 'diamond', name: 'Diamond', min: 300, color: '#6CCDE3', ink: '#A6E6F2', shade: '#1C6A7C' },
  { id: 'emerald', name: 'Emerald', min: 400, color: '#1FA463', ink: '#7EDCAA', shade: '#136B41' },
  { id: 'sapphire', name: 'Sapphire', min: 500, color: '#2F5FD0', ink: '#AFC3FF', shade: '#22469E' },
  { id: 'ruby', name: 'Ruby', min: 600, color: '#D02F4A', ink: '#FF9FAE', shade: '#9E1F35' },
  { id: 'crystal', name: 'Crystal', min: 800, color: '#A9BEE3', ink: '#CFDBF4', shade: '#475C82' },
  { id: 'opal', name: 'Opal', min: 1000, color: '#E7A2C6', ink: '#F5BEDB', shade: '#943D6D' },
  { id: 'amethyst', name: 'Amethyst', min: 1200, color: '#9B59D0', ink: '#D4B3F4', shade: '#6A33A0' },
  { id: 'obsidian', name: 'Obsidian', min: 1400, color: '#352A4A', ink: '#C4B8DE', shade: '#2E2440' },
  { id: 'ceris', name: 'Ceris', min: 1600, color: '#DE3163', ink: '#FF9EBB', shade: '#A51D46' },
  { id: 'adventurine', name: 'Adventurine', min: 1800, color: '#5E9F6E', ink: '#A9D9B2', shade: '#356B44' },
  { id: 'celestial', name: 'Celestial', min: 2000, color: '#6FA8FF', ink: '#B5D0FF', shade: '#2C5CB3' },
  { id: 'frost', name: 'Frost', min: 2200, color: '#8FDCF0', ink: '#BDEDF8', shade: '#246F87' },
  { id: 'jade', name: 'Jade', min: 2400, color: '#00A87E', ink: '#79E3C2', shade: '#007A5B' },
  { id: 'onyx', name: 'Onyx', min: 2600, color: '#1A1A1E', ink: '#DADAE2', shade: '#1A1A1E' },
  { id: 'sandipani', name: 'Sandipani', min: 2800, color: '#F0B93A', ink: '#FFD27A', shade: '#8A5A00' },
];
