import cathedral from '../assets/tui-cathedral.jpg';
import bridge from '../assets/tui-bridge.jpg';

const landmarks = [
  {
    name: 'Собор Святої Марії',
    image: cathedral,
    alt: 'Кам’яний фасад собору Святої Марії в Туї',
    description: 'Середньовічний кафедральний собор у старому місті.',
    author: 'farrangallo',
    source: 'https://commons.wikimedia.org/wiki/File:Catedral_de_Tui.jpg',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  {
    name: 'Старий міжнародний міст',
    image: bridge,
    alt: 'Освітлений міст між Туєм і Валенсою над річкою Мінью',
    description: 'Міст відкрили 1886 року. Він з’єднує Туй із португальською Валенсою.',
    author: 'Krzysztof Golik',
    source: 'https://commons.wikimedia.org/wiki/File:Old_international_bridge_Valenca_Tui.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
];

export default function CityPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <header className="space-y-4 rounded-2xl bg-emerald-950 p-6 text-white sm:p-10">
        <h1 className="text-5xl font-bold">Туй (Tui)</h1>
        <p className="text-lg text-emerald-100">
          Місто в Галісії на березі річки Мінью, яка відділяє Іспанію від Португалії.
        </p>
        <dl className="grid gap-4 border-t border-emerald-700 pt-4 sm:grid-cols-2">
          <div>
            <dt className="text-emerald-200">Країна</dt>
            <dd className="font-semibold">Іспанія</dd>
          </div>
          <div>
            <dt className="text-emerald-200">Рік заснування</dt>
            <dd className="font-semibold">Точний рік невідомий</dd>
          </div>
        </dl>
      </header>

      <p className="text-gray-700">
        Історія Туя сягає античності. У класичних джерелах згадується укріплення Castellum Tude.
        {' '}<a className="font-medium text-emerald-800 underline" href="https://tui.gal/en/municipio/historia">
          Історія міста
        </a>
      </p>

      <section aria-labelledby="landmarks-heading" className="space-y-4">
        <h2 id="landmarks-heading" className="text-2xl font-bold">Пам’ятки Туя</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {landmarks.map((landmark) => (
            <figure key={landmark.name} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <img src={landmark.image} alt={landmark.alt} className="aspect-video w-full object-cover" />
              <figcaption className="space-y-2 p-4">
                <h3 className="text-xl font-semibold">{landmark.name}</h3>
                <p className="text-gray-700">{landmark.description}</p>
                <p className="text-sm text-gray-600">
                  Фото <a className="underline" href={landmark.source}>{landmark.author}</a>
                  {' · '}<a className="underline" href={landmark.licenseUrl}>{landmark.license}</a>
                  {' · '}зменшено, підрізано в галереї
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
