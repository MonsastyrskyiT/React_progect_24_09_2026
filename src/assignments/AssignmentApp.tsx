import { useSyncExternalStore } from 'react';
import App from '../App';
import AboutPage from './AboutPage';
import BookPage from './BookPage';
import CityPage from './CityPage';

const sections = [
  { hash: '#about', label: 'Про мене' },
  { hash: '#tui', label: 'Туй' },
  { hash: '#metro-2033', label: 'Метро 2033' },
  { hash: '#diary', label: 'Щоденник' },
];

function subscribeToHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function getHash() {
  return window.location.hash;
}

export default function AssignmentApp() {
  const hash = useSyncExternalStore(subscribeToHash, getHash);
  const section = sections.find((item) => item.hash === hash) ?? sections[0];

  return (
    <>
      <nav aria-label="Розділи" className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap gap-2 px-4 py-3">
          {sections.map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              aria-current={section === item ? 'page' : undefined}
              className="rounded-lg px-4 py-2 font-semibold text-slate-800 hover:bg-slate-100 aria-[current=page]:bg-slate-900 aria-[current=page]:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
      {section.hash === '#about' && <AboutPage />}
      {section.hash === '#tui' && <CityPage />}
      {section.hash === '#metro-2033' && <BookPage />}
      <div hidden={section.hash !== '#diary'}>
        <App />
      </div>
    </>
  );
}
