'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { games, type Game } from '@/data/games';
import SectionHeading from '@/components/motion/SectionHeading';
import RevealGroup from '@/components/motion/RevealGroup';
import TiltCard from '@/components/motion/TiltCard';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { staggerParent, tiltIn } from '@/lib/motion';

/**
 * A muted gameplay loop that only plays while it is on screen. Four clips
 * autoplaying at once off-screen would burn battery and bandwidth for nothing,
 * so an observer starts and pauses each one. Under reduced motion the clip
 * never plays and the poster frame stands in for it.
 */
function GameClip({ game }: { game: Game }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // play() rejects when the browser blocks autoplay; the poster stays.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <video
      ref={ref}
      src={game.video}
      poster={game.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${game.title} gameplay`}
      className="h-full w-full object-cover"
    />
  );
}

export default function Games() {
  return (
    <section id="games" className="section-y relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="03 — Games"
          title="2D mobile games built with"
          accent="Flutter + Flame"
          subtitle="Designed, built and published solo, end to end: core mechanics, level design and difficulty tuning, store release and CI/CD. All live on Google Play."
          className="mb-16"
        />

        <RevealGroup
          variants={staggerParent(0.12)}
          className="grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          {games.map((game) => (
            <motion.div key={game.id} variants={tiltIn} className="h-full">
              <TiltCard max={5} lift={16} className="h-full rounded-2xl">
                <article className="glassmorphism group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 transition-colors duration-300 hover:border-accent/25">
                  <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-900">
                    <GameClip game={game} />
                  </div>

                  <div className="flex flex-grow flex-col space-y-4 p-6">
                    <div className="flex items-center gap-4">
                      <Image
                        src={game.icon}
                        alt={`${game.title} icon`}
                        width={256}
                        height={256}
                        sizes="56px"
                        className="h-14 w-14 shrink-0 rounded-[22%] shadow-[0_12px_28px_-14px_rgba(16,38,122,0.45)]"
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                          {game.genre}
                        </p>
                        <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-accent sm:text-xl">
                          {game.title}
                        </h3>
                      </div>
                    </div>

                    <p className="flex-grow text-pretty text-sm leading-relaxed text-slate-600">
                      {game.description}
                    </p>

                    <ul className="flex flex-wrap gap-1.5" aria-label="Highlights">
                      {game.highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-full bg-accent-100 px-2.5 py-1 text-[10px] font-semibold text-accent sm:text-xs"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {game.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600 sm:text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                      <a
                        href={game.androidUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-accent-fill px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-fill-strong"
                      >
                        <Play size={13} fill="currentColor" />
                        Google Play
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
