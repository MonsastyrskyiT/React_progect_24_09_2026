export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <article className="max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-slate-950">Про мене</h1>
        <dl className="mt-6 space-y-4">
          <div>
            <dt className="text-sm font-medium text-slate-600">Ім’я та прізвище</dt>
            <dd className="text-xl font-semibold">Tymofii Monastyrskyi</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-600">Контактний телефон</dt>
            <dd><a className="text-blue-800 underline" href="tel:+34644120722">+34 644 120 722</a></dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-600">Електронна адреса</dt>
            <dd><a className="text-blue-800 underline" href="mailto:arixttm@gmail.com">arixttm@gmail.com</a></dd>
          </div>
        </dl>
      </article>
    </main>
  );
}
