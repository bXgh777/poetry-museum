'use client';

import { useState } from 'react';

export default function SubscribePage() {
  const [email, setEmail] = useState('');
  const [selectedTier, setSelectedTier] = useState<'free' | 'patron'>('patron');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#9E7B36] uppercase">
          Museum Membership
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#23272A] sm:text-5xl">
          Weekly Poem Launches &amp; Circle
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C636A]">
          Receive newly unveiled poems every Sunday morning, private voice notes behind the
          manuscripts, and invitations to intimate reading salons.
        </p>
      </div>

      {/* Membership Tiers */}
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Free Tier */}
        <div
          onClick={() => setSelectedTier('free')}
          className={`cursor-pointer rounded-2xl border p-8 transition-all ${
            selectedTier === 'free'
              ? 'border-[#C5A059] bg-[#EEF4EF]/75 shadow-md'
              : 'border-[#E6DFD3] bg-white hover:border-[#C5A059]/60'
          }`}
        >
          <span className="text-xs font-semibold tracking-widest text-[#6C737A] uppercase">
            Gallery Visitor
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#23272A]">Free</h2>
          <p className="mt-2 text-xs text-[#5C636A]">
            For wandering readers who love slow Sunday mornings.
          </p>
          <div className="my-6 h-px bg-[#D8CBB8]/60" />
          <ul className="space-y-3 text-sm text-[#384047]">
            <li>✦ Weekly poem launch dispatched to your inbox</li>
            <li>✦ Full access to the public Gallery wing &amp; Aurelia bot</li>
            <li>✦ Monthly community reading list</li>
          </ul>
          <button
            type="button"
            onClick={() => setSelectedTier('free')}
            className="btn-gold mt-8 w-full rounded-full py-2.5 text-xs font-semibold tracking-wider uppercase"
          >
            {selectedTier === 'free' ? 'Selected: Visitor Pass' : 'Choose Visitor Pass'}
          </button>
        </div>

        {/* Patron Tier */}
        <div
          onClick={() => setSelectedTier('patron')}
          className={`cursor-pointer rounded-2xl border p-8 transition-all ${
            selectedTier === 'patron'
              ? 'border-[#C5A059] bg-[#FAF0F2]/80 shadow-md'
              : 'border-[#E6DFD3] bg-white hover:border-[#C5A059]/60'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-widest text-[#9E7B36] uppercase">
              Patron of the Atelier
            </span>
            <span className="rounded-full border border-[#C5A059] bg-[#F6EEDB] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-[#8C6A28] uppercase">
              Most Loved
            </span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#23272A]">
            ₹299 <span className="font-sans text-sm font-normal text-[#6C737A]">/ month</span>
          </h2>
          <p className="mt-2 text-xs text-[#5C636A]">
            For patrons supporting independent poetry, music, and workshops.
          </p>
          <div className="my-6 h-px bg-[#D8CBB8]/60" />
          <ul className="space-y-3 text-sm text-[#384047]">
            <li>✦ Everything in the Gallery Visitor pass</li>
            <li>✦ Unreleased draft manuscripts &amp; personal voice notes</li>
            <li>✦ Early-bird priority seats for local writer workshops</li>
            <li>✦ Private community salon discussions</li>
          </ul>
          <button
            type="button"
            onClick={() => setSelectedTier('patron')}
            className="btn-gold mt-8 w-full rounded-full py-2.5 text-xs font-semibold tracking-wider uppercase"
          >
            {selectedTier === 'patron' ? 'Selected: Patron Circle' : 'Choose Patron Circle'}
          </button>
        </div>
      </div>

      {/* Registration Box */}
      <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-[#C5A059]/50 bg-white p-8 text-center shadow-sm">
        {submitted ? (
          <div className="space-y-2">
            <p className="text-lg font-serif font-semibold text-[#23272A]">
              ✦ Welcome to the Atelier, {email}
            </p>
            <p className="text-xs text-[#5C636A]">
              You’re registered for the{' '}
              <span className="font-semibold text-[#9E7B36]">
                {selectedTier === 'patron' ? 'Patron of the Atelier' : 'Gallery Visitor'}
              </span>{' '}
              dispatch. Look out for Sunday’s envelope.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-[#23272A]">
              Complete Your Invitation
            </h3>
            <p className="text-xs text-[#6C737A]">
              Selected Tier:{' '}
              <strong className="text-[#9E7B36]">
                {selectedTier === 'patron' ? 'Patron of the Atelier (₹299/mo)' : 'Gallery Visitor (Free)'}
              </strong>
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 rounded-full border border-[#D8CBB8] bg-[#FCFBF9] px-5 py-2.5 text-sm text-[#23272A] focus:border-[#C5A059] focus:outline-none"
              />
              <button
                type="submit"
                className="btn-gold rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase"
              >
                Subscribe
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
