import Link from 'next/link';
import { POEMS } from '@/data/poems';

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-12 text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#9E7B36] uppercase">
          Permanent Collection
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#23272A] sm:text-5xl">
          The Exhibition Wing
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#5C636A]">
          Select a framed manuscript to enter its dedicated room, listen to its ambient score and
          spoken reading, and uncover the meaning behind every line.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {POEMS.map((poem) => (
          <div
            key={poem.slug}
            className="group relative overflow-hidden rounded-2xl border border-[#C5A059]/40 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div
              className="mb-6 h-48 w-full rounded-xl bg-cover bg-center"
              style={{ backgroundImage: `url(${poem.backgroundImage})` }}
            />
            <span className="text-xs font-medium tracking-widest text-[#9E7B36] uppercase">
              {poem.subtitle}
            </span>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#23272A]">
              {poem.title}
            </h2>
            <p className="mt-2 font-serif text-base italic text-[#5C636A]">
              “{poem.lines[0].text}”
            </p>
            <div className="mt-6">
              <Link
                href={`/poem/${poem.slug}`}
                className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium tracking-wider uppercase"
              >
                <span>Enter Poem Room</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
