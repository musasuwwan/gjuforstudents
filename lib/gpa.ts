export const defaultScale: Record<string, number> = {
  A: 4,
  'A-': 3.7,
  'B+': 3.3,
  B: 3,
  'B-': 2.7,
  'C+': 2.3,
  C: 2,
  D: 1,
  F: 0
};

export function percentageToLetter(p: number) {
  if (p >= 93) return 'A';
  if (p >= 90) return 'A-';
  if (p >= 87) return 'B+';
  if (p >= 83) return 'B';
  if (p >= 80) return 'B-';
  if (p >= 77) return 'C+';
  if (p >= 73) return 'C';
  if (p >= 60) return 'D';
  return 'F';
}

export function weightedGPA(courses: { credits: number; percent: number }[], scale = defaultScale) {
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  if (!totalCredits) return 0;
  const points = courses.reduce((sum, c) => {
    const letter = percentageToLetter(c.percent);
    return sum + c.credits * (scale[letter] ?? 0);
  }, 0);
  return Number((points / totalCredits).toFixed(2));
}
