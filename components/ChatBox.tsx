'use client';

import { useState } from 'react';

export default function ChatBox({ courseId }: { courseId: string }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<{ q: string; a: string; citations: string[] }[]>([]);

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`/api/courses/${courseId}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question })
    });
    const data = await res.json();
    setMessages((prev) => [...prev, { q: question, a: data.answer, citations: data.citations }]);
    setQuestion('');
  }

  return (
    <div className="grid">
      <form onSubmit={ask} className="grid" style={{ gridTemplateColumns: '1fr auto' }}>
        <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask from your course material only..." required />
        <button type="submit">Ask</button>
      </form>
      {messages.map((m, i) => (
        <article className="card" key={i}>
          <strong>Q: {m.q}</strong>
          <p>{m.a}</p>
          {!!m.citations.length && <small>Citations: {m.citations.join(', ')}</small>}
        </article>
      ))}
    </div>
  );
}
