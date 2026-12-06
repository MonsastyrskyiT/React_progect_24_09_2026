import { useEffect, useRef, useState } from 'react';

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export default function FocusTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [note, setNote] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const interval = window.setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isActive]);

  const stopTimer = () => {
    setIsActive(false);
    inputRef.current?.focus();
  };

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-bold">Таймер фокусування</h2>
      <p className="mb-6 text-center font-mono text-4xl font-bold text-blue-700">
        {formatTime(seconds)}
      </p>
      <div className="mb-4 flex gap-2">
        {isActive ? (
          <button type="button" onClick={stopTimer} className="flex-1 rounded-lg bg-red-100 px-4 py-2 text-red-700">
            Зупинити
          </button>
        ) : (
          <button type="button" onClick={() => setIsActive(true)} className="flex-1 rounded-lg bg-green-100 px-4 py-2 text-green-700">
            Почати
          </button>
        )}
        <button
          type="button"
          className="rounded-lg bg-gray-100 px-4 py-2"
          onClick={() => {
            setIsActive(false);
            setSeconds(0);
          }}
        >
          Скинути
        </button>
      </div>
      <label htmlFor="focus-note" className="mb-1 block">Що ви встигли вивчити?</label>
      <input
        id="focus-note"
        ref={inputRef}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Напишіть коротку нотатку..."
        className="w-full rounded border p-2"
      />
    </section>
  );
}
