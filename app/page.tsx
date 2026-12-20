import Link from 'next/link';
import { POEMS } from '@/data/poems';

export default function HomePage() {
  const featuredPoem = POEMS[0];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Hero Foyer */}
      <section className="relative overflow-hidden rounded-3xl border border-[#C5A059]/45 bg-gradient-to-br from-[#FCFBF9] via-[#EEF4EF]/75 to-[#FAF0F2]/80 p-10 text-center shadow-[0_20px_60px_rgba(35,39,42,0.05)] sm:p-20">
        <p className="text-xs font-medium tracking-[0.28em] text-[#9E7B36] uppercase">
          Welcome to the Exhibition
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight font-semibold text-[#23272A] sm:text-6xl">
          A Quiet Sanctuary for Verse, Voice &amp; Unspoken Meaning
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#52585E] sm:text-base">
          Wander through curated rooms of poetry, listen to spoken readings accompanied by custom
          ambient scores, and invite our archivist to reveal the story tucked inside every line.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/gallery"
            className="btn-gold rounded-full px-7 py-3 text-xs font-semibold tracking-widest uppercase"
          >
            Enter the Gallery →
          </Link>
          <Link
            href="/subscribe"
            className="btn-gold rounded-full px-7 py-3 text-xs font-semibold tracking-widest uppercase"
          >
            Join Weekly Launches
          </Link>
        </div>
      </section>

      {/* Poem of the Week Spotlight */}
      {featuredPoem && (
        <section className="mt-20">
          <div className="mb-8 flex items-end justify-between border-b border-[#E6DFD3] pb-4">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B36] uppercase">
                Poem of the Week
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#23272A]">
                Featured Room This Week
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-xs font-medium tracking-wider text-[#9E7B36] uppercase hover:underline"
            >
              View All Rooms →
            </Link>
          </div>

          <div className="grid items-center gap-8 rounded-2xl border border-[#C5A059]/40 bg-white p-8 shadow-sm md:grid-cols-2 sm:p-10">
            <div
              className="h-64 w-full rounded-xl border border-[#E6DFD3] bg-cover bg-center"
              style={{ backgroundImage: `url(${featuredPoem.backgroundImage})` }}
            />
            <div>
              <span className="text-xs font-medium tracking-widest text-[#9E7B36] uppercase">
                {featuredPoem.subtitle}
              </span>
              <h3 className="mt-2 font-poem text-3xl font-semibold text-[#23272A]">
                {featuredPoem.title}
              </h3>
              <blockquote className="mt-4 border-l-2 border-[#C5A059] pl-4 font-poem text-lg italic text-[#4A5056]">
                “{featuredPoem.lines[0]?.text}
                <br />
                {featuredPoem.lines[1]?.text}”
              </blockquote>
              <div className="mt-7">
                <Link
                  href={`/poem/${featuredPoem.slug}`}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase"
                >
                  <span>Step Inside Room</span>
                  <span>✦</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Author Section */}
      <section className="mt-20">
        <div className="flex flex-col items-center gap-8 rounded-3xl border border-[#C5A059]/45 bg-gradient-to-r from-[#FAF0F2]/75 via-[#FCFBF9] to-[#EEF4EF]/75 p-8 shadow-sm sm:flex-row sm:gap-12 sm:p-12">
          {/* Left-Aligned Circular Portrait Frame */}
          <div className="shrink-0">
            <div className="relative h-44 w-44 rounded-full border-2 border-[#C5A059] bg-[#F6EEDB] p-1.5 shadow-[0_12px_30px_rgba(197,160,89,0.22)] sm:h-52 sm:w-52">
              <img
                src="/images/author.jpg"
                alt="Biyas Ghosh — Author"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Parallel Right-Side Author Bio */}
          <div className="text-center sm:text-left">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#9E7B36] uppercase">
              Author
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#23272A] sm:text-4xl">
              Biyas Ghosh
            </h2>
            <div className="mx-auto my-4 h-px w-14 bg-[#C5A059] sm:mx-0" />
            <p className="max-w-2xl text-sm leading-relaxed text-[#4A5056] sm:text-base">
              Writing between English and Bengali, Biyas Ghosh gathers fleeting moments from old
              Calcutta windows, autumn festivities, and quiet afternoons into lyrical verse. Each
              exhibit in this digital museum pairs spoken word and ambient soundscapes with the
              hidden stories woven beneath every line.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
              <Link
                href="/workshops"
                className="btn-gold rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase"
              >
                Join a Workshop
              </Link>
              <Link
                href="/submit"
                className="btn-gold rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase"
              >
                Write to the Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
