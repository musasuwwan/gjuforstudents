type Snippet = { source: string; text: string };

export function answerFromCourseContext(question: string, snippets: Snippet[]) {
  const terms = question.toLowerCase().split(/\W+/).filter((t) => t.length > 2);
  const ranked = snippets
    .map((s) => ({ ...s, score: terms.reduce((acc, t) => acc + (s.text.toLowerCase().includes(t) ? 1 : 0), 0) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (!ranked.length) {
    return {
      answer:
        'I cannot answer this from your uploaded files/notes yet. Please upload relevant material or add notes for this course.',
      citations: [] as string[]
    };
  }

  return {
    answer: `Based on your course materials: ${ranked.map((r) => r.text.slice(0, 180)).join(' ')}`,
    citations: ranked.map((r) => r.source)
  };
}
