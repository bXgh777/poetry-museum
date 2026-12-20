'use client';

import { Poem, PoemLine } from '@/data/poems';

interface CuratorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  poem: Poem;
  selectedLine: PoemLine;
  onSelectLine: (line: PoemLine) => void;
}

export default function CuratorDrawer({
  isOpen,
  onClose,
  poem,
  selectedLine,
  onSelectLine,
}: CuratorDrawerProps) {
  return (
    <aside
      className={`fixed top-0 right-0 z-50 h-full w-full max-w-md border-l border-[#C5A059]/50 bg-[#FCFBF9]/95 p-7 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex h-full flex-col justify-between overflow-y-auto">
        <div>
          <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A059] bg-[#FAF0F2] text-sm text-[#9E7B36]">
                ✦
              </span>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#23272A]">
                  Aurelia, The Archivist
                </h2>
                <p className="text-[11px] tracking-wider text-[#7A828A] uppercase">
                  Line-by-Line Notes
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="btn-gold rounded-full px-3 py-1 text-xs font-medium"
            >
              Close
            </button>
          </div>

          <div className="mt-5 rounded-xl border border-[#D8E5DA] bg-[#EEF4EF]/70 p-4 text-sm italic text-[#384047]">
            “{poem.curatorIntro}”
          </div>

          <div className="mt-6 rounded-xl border border-[#C5A059]/60 bg-[#FAF0F2]/60 p-5">
            <span className="text-[11px] font-semibold tracking-widest text-[#9E7B36] uppercase">
              Line {selectedLine.id} of {poem.lines.length}
            </span>
            <blockquote className="mt-2 font-poem text-lg text-[#23272A]">
              “{selectedLine.text}”
            </blockquote>

            {selectedLine.translation && (
              <p className="mt-2 rounded-lg bg-white/75 px-3 py-2 font-serif text-sm italic text-[#7A6232]">
                <span className="not-italic font-sans text-[10px] font-semibold tracking-wider text-[#9E7B36] uppercase">
                  English Translation:{' '}
                </span>
                “{selectedLine.translation}”
              </p>
            )}

            <div className="my-3 h-px w-10 bg-[#C5A059]" />
            <p className="text-sm leading-relaxed text-[#384047]">
              {selectedLine.meaning}
            </p>
          </div>

          <div className="mt-6">
            <p className="mb-2.5 text-xs font-medium tracking-wider text-[#6C737A] uppercase">
              Jump to another line
            </p>
            <div className="space-y-1.5">
              {poem.lines.map((line) => (
                <button
                  key={line.id}
                  onClick={() => onSelectLine(line)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    line.id === selectedLine.id
                      ? 'border border-[#C5A059] bg-[#F6EEDB]/70 font-medium text-[#23272A]'
                      : 'bg-white/70 text-[#555C63] hover:bg-[#EEF4EF]'
                  }`}
                >
                  <span className="mr-2 font-semibold text-[#9E7B36]">
                    {String(line.id).padStart(2, '0')}.
                  </span>
                  {line.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
