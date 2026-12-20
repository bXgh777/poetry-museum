'use client';

import { useState } from 'react';

export default function SubmitPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Original Poem or Verse');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, category, title, content }),
      });

      if (!res.ok) throw new Error('Submission failed');
      setStatus('sent');
      setName('');
      setEmail('');
      setTitle('');
      setContent('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#9E7B36] uppercase">
          Open Correspondence
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#23272A] sm:text-5xl">
          The Curator’s Desk
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C636A]">
          Leave a poem, a half-formed thought, or a prompt on the desk. Selected pieces are
          curated and featured in my weekly community article.
        </p>
      </div>

      <div className="rounded-2xl border border-[#C5A059]/45 bg-white p-8 shadow-sm sm:p-12">
        {status === 'sent' ? (
          <div className="rounded-xl border border-[#D8E5DA] bg-[#EEF4EF]/70 p-8 text-center">
            <p className="font-serif text-2xl font-semibold text-[#23272A]">
              ✦ Placed Safely on the Desk
            </p>
            <p className="mt-2 text-sm text-[#4A5056]">
              Thank you for sharing your words. If selected for this week’s article, I will reach
              out before publication.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="btn-gold mt-6 rounded-full px-6 py-2 text-xs font-semibold tracking-wider uppercase"
            >
              Send Another Piece
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#4A5056] uppercase">
                  Your Name / Pen Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Sen"
                  className="w-full rounded-xl border border-[#D8CBB8] bg-[#FCFBF9] px-4 py-2.5 text-sm text-[#23272A] focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#4A5056] uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#D8CBB8] bg-[#FCFBF9] px-4 py-2.5 text-sm text-[#23272A] focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#4A5056] uppercase">
                  Contribution Type
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#D8CBB8] bg-[#FCFBF9] px-4 py-2.5 text-sm text-[#23272A] focus:border-[#C5A059] focus:outline-none"
                >
                  <option>Original Poem or Verse</option>
                  <option>Short Reflection / Thought</option>
                  <option>Prompt Idea for Weekly Article</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#4A5056] uppercase">
                  Working Title (Optional)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Untitled Note"
                  className="w-full rounded-xl border border-[#D8CBB8] bg-[#FCFBF9] px-4 py-2.5 text-sm text-[#23272A] focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#4A5056] uppercase">
                Your Writing or Idea
              </label>
              <textarea
                rows={6}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your verses, reflections, or prompts here..."
                className="w-full rounded-xl border border-[#D8CBB8] bg-[#FCFBF9] p-4 font-serif text-base text-[#23272A] focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <p className="text-xs text-red-600">
                Something went wrong sending your note. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-gold w-full rounded-full py-3 text-xs font-semibold tracking-widest uppercase"
            >
              {status === 'sending' ? 'Sealing Envelope...' : 'Submit to Weekly Article ✦'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
