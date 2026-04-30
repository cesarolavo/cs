export const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const MODE_NAMES = [
  'Jônio (Maior Natural)',
  'Dórico',
  'Frígio',
  'Lídio',
  'Mixolídio',
  'Eólio (Menor Natural)',
  'Lócrio'
];

export const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

// Intervals for Modes in semitones from root
export const MODE_INTERVALS = [
  [0, 2, 4, 5, 7, 9, 11], // Jônio
  [0, 2, 3, 5, 7, 9, 10], // Dórico
  [0, 1, 3, 5, 7, 8, 10], // Frígio
  [0, 2, 4, 6, 7, 9, 11], // Lídio
  [0, 2, 4, 5, 7, 9, 10], // Mixolídio
  [0, 2, 3, 5, 7, 8, 10], // Eólio
  [0, 1, 3, 5, 6, 8, 10]  // Lócrio
];

export function getNoteIndex(note: string, useFlats: boolean): number {
  const notes = useFlats ? NOTES_FLAT : NOTES_SHARP;
  // Fallback to sharp if not found in flat, and vice-versa
  let idx = notes.indexOf(note);
  if (idx === -1) {
    idx = (useFlats ? NOTES_SHARP : NOTES_FLAT).indexOf(note);
  }
  return idx;
}

export function getNoteByInterval(rootIdx: number, interval: number, useFlats: boolean): string {
  const notes = useFlats ? NOTES_FLAT : NOTES_SHARP;
  return notes[(rootIdx + interval) % 12];
}

// Calculate semitone distance between two notes
function getDistance(note1: string, note2: string, useFlats: boolean): number {
  const idx1 = getNoteIndex(note1, useFlats);
  const idx2 = getNoteIndex(note2, useFlats);
  return (idx2 - idx1 + 12) % 12;
}

export function getTriadName(rootNote: string, thirdNote: string, fifthNote: string, useFlats: boolean): string {
  const thirdDist = getDistance(rootNote, thirdNote, useFlats);
  const fifthDist = getDistance(rootNote, fifthNote, useFlats);

  if (thirdDist === 4 && fifthDist === 7) return rootNote; // Major
  if (thirdDist === 3 && fifthDist === 7) return `${rootNote}m`; // Minor
  if (thirdDist === 3 && fifthDist === 6) return `${rootNote}m(b5)`; // Diminished
  if (thirdDist === 4 && fifthDist === 8) return `${rootNote}aug`; // Augmented
  
  return `${rootNote}?`;
}

export function getTetradName(rootNote: string, thirdNote: string, fifthNote: string, seventhNote: string, useFlats: boolean): string {
  const thirdDist = getDistance(rootNote, thirdNote, useFlats);
  const fifthDist = getDistance(rootNote, fifthNote, useFlats);
  const seventhDist = getDistance(rootNote, seventhNote, useFlats);

  // Major 7th
  if (thirdDist === 4 && fifthDist === 7 && seventhDist === 11) return `${rootNote}7M`;
  // Dominant 7th
  if (thirdDist === 4 && fifthDist === 7 && seventhDist === 10) return `${rootNote}7`;
  // Minor 7th
  if (thirdDist === 3 && fifthDist === 7 && seventhDist === 10) return `${rootNote}m7`;
  // Minor 7th flat 5 (Half-diminished)
  if (thirdDist === 3 && fifthDist === 6 && seventhDist === 10) return `${rootNote}m7(b5)`;
  // Diminished 7th
  if (thirdDist === 3 && fifthDist === 6 && seventhDist === 9) return `${rootNote}dim7`;
  // Minor Major 7th
  if (thirdDist === 3 && fifthDist === 7 && seventhDist === 11) return `${rootNote}m(7M)`;

  return `${rootNote}?`;
}

export interface ChordData {
  degree: string;
  notes: string[];
  name: string;
}

export interface ModeData {
  name: string;
  degree: string;
  notes: string[];
  triads: ChordData[];
  tetrads: ChordData[];
}

export function generateModes(rootNote: string, useFlats: boolean): ModeData[] {
  const rootIdx = getNoteIndex(rootNote, useFlats);
  if (rootIdx === -1) return [];

  const modes: ModeData[] = [];

  for (let i = 0; i < 7; i++) {
    const modeNotes = MODE_INTERVALS[i].map(interval => getNoteByInterval(rootIdx, interval, useFlats));

    const triads: ChordData[] = [];
    const tetrads: ChordData[] = [];

    for (let j = 0; j < 7; j++) {
      const triadNotes = [
        modeNotes[j],
        modeNotes[(j + 2) % 7],
        modeNotes[(j + 4) % 7]
      ];
      const tetradNotes = [
        ...triadNotes,
        modeNotes[(j + 6) % 7]
      ];

      triads.push({
        degree: ROMAN_NUMERALS[j],
        notes: triadNotes,
        name: getTriadName(triadNotes[0], triadNotes[1], triadNotes[2], useFlats)
      });

      tetrads.push({
        degree: ROMAN_NUMERALS[j],
        notes: tetradNotes,
        name: getTetradName(tetradNotes[0], tetradNotes[1], tetradNotes[2], tetradNotes[3], useFlats)
      });
    }

    modes.push({
      name: MODE_NAMES[i],
      degree: (i + 1).toString(),
      notes: modeNotes,
      triads,
      tetrads
    });
  }

  return modes;
}
