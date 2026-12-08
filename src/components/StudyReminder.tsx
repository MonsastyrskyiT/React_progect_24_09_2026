import { useEffect, useRef, useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';

const maxSeconds = 2_147_483;

export default function StudyReminder() {
  const [message, setMessage] = useState('');
  const [seconds, setSeconds] = useState('10');
  const [isRunning, setIsRunning] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function startTimer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = message.trim();
    const delay = Number(seconds);
    if (timeoutRef.current !== null || !text || !Number.isInteger(delay) || delay < 1 || delay > maxSeconds) return;

    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null;
      setIsRunning(false);
      toast(text);
    }, delay * 1000);
    setIsRunning(true);
  }

  function cancelTimer() {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsRunning(false);
  }

  return (
    <form className="max-w-xl space-y-4" onSubmit={startTimer}>
      <label className="block space-y-1">
        <span className="block font-semibold">Текст нагадування</span>
        <input
          className="block w-full rounded-md border border-slate-400 p-2"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Час повторити хуки!"
          required
        />
      </label>
      <label className="block space-y-1">
        <span className="block font-semibold">Час у секундах</span>
        <input
          className="block w-full rounded-md border border-slate-400 p-2"
          type="number"
          min={1}
          max={maxSeconds}
          step={1}
          value={seconds}
          onChange={(event) => setSeconds(event.target.value)}
          required
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={isRunning || !message.trim()}
          className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
        >
          Запустити таймер
        </button>
        {isRunning && (
          <button type="button" onClick={cancelTimer} className="rounded-md border border-slate-400 px-4 py-2">
            Скасувати таймер
          </button>
        )}
      </div>
      <p role="status">{isRunning ? 'Таймер запущено.' : ''}</p>
    </form>
  );
}
