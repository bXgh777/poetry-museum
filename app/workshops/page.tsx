'use client';

import { useState } from 'react';

interface Workshop {
  id: string;
  title: string;
  date: string;
  format: string;
  seatsLeft: number;
  description: string;
  hue: 'sage' | 'blush';
}

const WORKSHOPS: Workshop[] = [
  {
    id: 'imagery-memory',
    title: 'Bottling Memory: Sensory Imagery & Metaphor',
    date: 'Sunday, January 11 • 4:00 PM IST',
    format: 'In-Person Salon (Kolkata) & Live Stream',
    seatsLeft: 6,
    description:
      'An intimate afternoon workshop co-hosted with local poets exploring how everyday objects carry emotional weight.',
    hue: 'sage',
  },
  {
    id: 'voice-cadence',
    title: 'The Spoken Line: Rhythm, Pauses & Reading Aloud',
    date: 'Saturday, January 24 • 5:30 PM IST',
    format: 'Intimate Studio Circle',
    seatsLeft: 4,
    description:
      'Bring a work-in-progress poem. We will practice pacing, breath, and pairing spoken verse with subtle ambient soundscapes.',
    hue: 'blush',
  },
];

export default function WorkshopsPage() {
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);

  const confirmSeat = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setReservedIds((prev) => [...prev, id]);
    setActiveBookingId(null);
    setGuestName('');
    setGuestEmail('');
  };

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-12 text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#9E7B36] uppercase">
          Collaborative Salons
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#23272A] sm:text-5xl">
          Workshops with Local Writers
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C636A]">
          Small-table gatherings designed to write together, critique gently, and celebrate
          emerging voices in our community.
        </p>
      </div>

      <div className="space-y-8">
        {WORKSHOPS.map((ws) => {
          const isReserved = reservedIds.includes(ws.id);
          const isBooking = activeBookingId === ws.id;

          return (
            <div
              key={ws.id}
              className={`rounded-2xl border border-[#C5A059]/45 p-8 shadow-sm ${
                ws.hue === 'sage' ? 'bg-[#EEF4EF]/65' : 'bg-[#FAF0F2]/65'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#9E7B36] uppercase">
                    {ws.date}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#23272A] sm:text-3xl">
                    {ws.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#5C636A]">{ws.format}</p>
                </div>

                <span className="rounded-full border border-[#C5A059]/50 bg-white/90 px-3.5 py-1 text-xs font-medium text-[#23272A]">
                  {isReserved ? ws.seatsLeft - 1 : ws.seatsLeft} seats remaining
                </span>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#384047]">
                {ws.description}
              </p>

              <div className="mt-6">
                {isReserved ? (
                  <p className="inline-block rounded-full border border-[#C5A059] bg-white px-5 py-2 text-xs font-semibold text-[#8C6A28]">
                    ✦ Seat Reserved — Check your inbox for salon details
                  </p>
                ) : isBooking ? (
                  <form
                    onSubmit={(e) => confirmSeat(e, ws.id)}
                    className="mt-4 flex flex-col gap-3 rounded-xl border border-[#C5A059]/40 bg-white p-4 sm:flex-row"
                  >
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Your Name"
                      className="rounded-full border border-[#D8CBB8] px-4 py-2 text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="Your Email"
                      className="flex-1 rounded-full border border-[#D8CBB8] px-4 py-2 text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="btn-gold rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase"
                    >
                      Confirm Seat
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={() => setActiveBookingId(ws.id)}
                    className="btn-gold rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase"
                  >
                    Reserve a Seat
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
