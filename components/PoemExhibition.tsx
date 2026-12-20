'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Poem, PoemLine } from '@/data/poems';
import CuratorDrawer from './CuratorDrawer';

export default function PoemExhibition({ poem }: { poem: Poem }) {
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [selectedLine, setSelectedLine] = useState<PoemLine>(poem.lines[0]);

  const voiceRef = useRef<HTMLAudioElement | null>(null);
  const ambientRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (ambientRef.current) {
      ambientRef.current.volume = 0.22;
    }
  }, []);

  const toggleVoice = () => {
    if (!voiceRef.current) return;
    if (isVoicePlaying) {
      voiceRef.current.pause();
      setIsVoicePlaying(false);
    } else {
      voiceRef.current.play();
      setIsVoicePlaying(true);
    }
  };

  const toggleAmbient = () => {
    if (!ambientRef.current) return;
    if (isAmbientPlaying) {
      ambientRef.current.pause();
      setIsAmbientPlaying(false);
    } else {
      ambientRef.current.play();
      setIsAmbientPlaying(true);
    }
  };

  const handleLineSelect = (line: PoemLine) => {
    setSelectedLine(line);
    setIsDrawerOpen(true);
  };

  const hasTranslations = poem.lines.some((l) => Boolean(l.translation));

  const pastelTint =
    poem.accentHue === 'sage'
      ? 'from-[#FCFBF9]/60 via-[#EEF4EF]/52 to-[#FCFBF9]/65'
      : 'from-[#FCFBF9]/60 via-[#FAF0F2]/52 to-[#FCFBF9]/65';

  return (
    <div className="relative min-h-[calc(100vh-65px)] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{ backgroundImage: `url(${poem.backgroundImage})` }}
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${pastelTint}`} />

      <audio
        ref={voiceRef}
        src={poem.voiceAudioUrl}
        onEnded={() => setIsVoicePlaying(false)}
      />
      <audio ref={ambientRef} src={poem.ambientMusicUrl} loop />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col px-6 py-12">
        {/* Top Utility Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D8CBB8]/60 pb-4">
          <Link
            href="/gallery"
            className="text-xs font-medium tracking-widest text-[#5C636A] uppercase transition-colors hover:text-[#23272A]"
          >
            ← Return to Gallery
          </Link>

          {/* Golden Action Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={toggleAmbient}
              className="btn-gold flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide"
            >
              <span>{isAmbientPlaying ? '❚❚' : '♪'}</span>
              <span>{isAmbientPlaying ? 'Ambient On' : 'Ambient Score'}</span>
            </button>

            <button
              onClick={toggleVoice}
              className="btn-gold flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide"
            >
              <span>{isVoicePlaying ? '❚❚' : '▶'}</span>
              <span>{isVoicePlaying ? 'Pause Voice' : 'Read Aloud'}</span>
            </button>

            {hasTranslations && (
              <button
                onClick={() => setShowTranslation((prev) => !prev)}
                className="btn-gold flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide"
              >
                <span>文A</span>
                <span>{showTranslation ? 'Hide English' : 'Translate'}</span>
              </button>
            )}

            <button
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              className="btn-gold flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide"
            >
              <span>✦</span>
              <span>{isDrawerOpen ? 'Hide Meaning' : 'Meaning'}</span>
            </button>
          </div>
        </div>

        {/* Framed Poem Manuscript */}
        <article className="mx-auto w-full max-w-2xl rounded-2xl border border-[#C5A059]/45 bg-[#FCFBF9]/88 p-8 shadow-[0_20px_50px_rgba(35,39,42,0.06)] backdrop-blur-md sm:p-14">
          <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[#9E7B36] uppercase">
            {poem.subtitle}
          </p>
          <h1 className="font-poem text-3xl font-semibold text-[#23272A] sm:text-4xl">
            {poem.title}
          </h1>
          <div className="my-6 h-px w-16 bg-[#C5A059]" />

          <div className="space-y-4">
            {poem.lines.map((line) => {
              const isSelected = isDrawerOpen && selectedLine.id === line.id;
              return (
                <div
                  key={line.id}
                  onClick={() => handleLineSelect(line)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 transition-all ${
                    isSelected
                      ? 'bg-[#FAF0F2] text-[#23272A] ring-1 ring-[#C5A059]'
                      : 'text-[#2C3136] hover:bg-[#EEF4EF]/80'
                  }`}
                >
                  <p className="font-poem text-xl leading-relaxed sm:text-2xl">{line.text}</p>
                  {showTranslation && line.translation && (
                    <p className="mt-1 font-serif text-base italic text-[#7A6232]">
                      {line.translation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-10 text-xs italic text-[#6C737A]">
            Tip: Click any verse line above or tap the golden Meaning button to summon Aurelia.
          </p>
        </article>
      </div>

      <CuratorDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        poem={poem}
        selectedLine={selectedLine}
        onSelectLine={setSelectedLine}
      />
    </div>
  );
}
