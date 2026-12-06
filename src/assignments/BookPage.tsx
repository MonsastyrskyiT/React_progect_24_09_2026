const bookFacts = [
  { label: 'Автор', value: 'Дмитро Олексійович Ґлуховський' },
  { label: 'Жанр', value: 'Постапокаліптична фантастика, антиутопія' },
  { label: 'Кількість сторінок', value: '616' },
];

const reviews = [
  {
    title: 'Атмосфера',
    text: 'Темні тунелі й тиша між станціями створюють напругу навіть у сценах, де нічого загрозливого не відбувається.',
  },
  {
    title: 'Світ роману',
    text: 'Найцікавіше спостерігати, як сусідні станції виробляють різні правила й погляди на світ, хоча всі мешканці пережили одну катастрофу.',
  },
  {
    title: 'Темп оповіді',
    text: 'Довгі розмови подекуди сповільнюють подорож Артема, зате дають зрозуміти, чому мешканці метро так по-різному уявляють майбутнє.',
  },
];

export default function BookPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <header className="space-y-5 rounded-2xl bg-slate-950 p-6 text-white sm:p-10">
        <h1 className="text-5xl font-bold">Метро 2033</h1>
        <p className="max-w-2xl text-lg text-slate-200">
          Після ядерної війни вцілілі живуть на станціях московського метро.
          Артем вирушає зі станції ВДНГ у небезпечну подорож, щоб урятувати свій дім.
        </p>
        <dl className="grid gap-4 border-t border-slate-700 pt-4 sm:grid-cols-3">
          {bookFacts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-slate-300">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <a className="inline-block text-amber-200 underline" href="https://bohdan-books.com/catalog/book/137182/">
          Українське видання «Богдан», ISBN 978-966-10-6112-4
        </a>
      </header>

      <section aria-labelledby="reviews-heading" className="space-y-4">
        <h2 id="reviews-heading" className="text-2xl font-bold">Короткі рецензії</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.title} className="space-y-2 rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="text-lg font-semibold">{review.title}</h3>
              <p className="text-gray-700">{review.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
