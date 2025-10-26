'use client';

import { useMemo, useState } from 'react';

const greetings = [
  'Hi',
  'Hola',
  'Bonjour',
  'Ciao',
  'Olá',
  'Hallo',
  'Hej',
  'Salam',
  'Namaste',
  'Konnichiwa',
  'Annyeong',
  'Merhaba',
  'Sawasdee',
  'Habari',
  'Shalom',
];

const backgroundPalette = [
  'from-emerald-400 to-cyan-500',
  'from-violet-500 to-sky-500',
  'from-orange-500 to-rose-500',
  'from-amber-400 to-lime-500',
  'from-pink-500 to-purple-500',
];

const GreetingShowcase = () => {
  const [index, setIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);

  const currentGreeting = greetings[index];
  const accentClass = useMemo(
    () => backgroundPalette[colorIndex % backgroundPalette.length],
    [colorIndex]
  );

  const cycleGreeting = () => {
    setIndex((value) => (value + 1) % greetings.length);
    setColorIndex((value) => (value + 1) % backgroundPalette.length);
  };

  return (
    <section className="flex w-full flex-col items-center gap-6">
      <div className="relative flex w-full flex-col items-center overflow-hidden rounded-3xl bg-white/80 p-12 text-center shadow-2xl backdrop-blur sm:p-16">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/10" />
        <span className="relative z-10 text-base font-semibold uppercase tracking-[0.35em] text-zinc-500">
          Just Saying
        </span>
        <h1 className="relative z-10 text-balance text-6xl font-black tracking-tight text-zinc-900 sm:text-7xl">
          {currentGreeting} there!
        </h1>
        <p className="relative z-10 mt-4 max-w-xl text-pretty text-lg text-zinc-600 sm:text-xl">
          A simple greeting can brighten a day. Tap the button to say hi in
          another language and share the vibe across the globe.
        </p>
        <div className="relative z-10 mt-10 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            onClick={cycleGreeting}
            className="rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-zinc-700"
          >
            Say hi differently
          </button>
          <div className="flex items-center justify-center gap-2 rounded-full bg-white/70 px-6 py-3 text-sm font-medium text-zinc-600 shadow-inner">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Spread a quick hello</span>
          </div>
        </div>
      </div>

      <div
        className={`grid w-full grid-cols-2 gap-3 text-sm sm:grid-cols-4 lg:grid-cols-8`}
      >
        {greetings.map((greeting) => (
          <span
            key={greeting}
            className="rounded-full border border-white/60 bg-white/40 px-3 py-2 text-center font-semibold text-zinc-700 shadow-sm backdrop-blur transition hover:border-white hover:bg-white"
          >
            {greeting}
          </span>
        ))}
      </div>

      <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-gray-900 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-white/60">
            Today&apos;s vibe
          </p>
          <p className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
            {currentGreeting} means we&apos;re close.
          </p>
        </div>
        <div
          className={`mt-6 h-32 w-full rounded-2xl bg-gradient-to-br ${accentClass} sm:mt-0 sm:w-48`}
        />
      </div>
    </section>
  );
};

export default GreetingShowcase;

