interface HeaderProps {
  studentName: string;
}

export default function Header({ studentName }: HeaderProps) {
  const name = studentName.trim();

  return (
    <header className="bg-blue-900 px-4 py-3 text-center text-white">
      <h1 className="text-2xl font-bold">Електронний щоденник студента</h1>
      <p className="text-lg">{name ? `Вітаємо, ${name}!` : 'Вітаємо!'} Гарного навчання!</p>
    </header>
  );
}
