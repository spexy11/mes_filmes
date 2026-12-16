import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-800 p-4 text-white">
      <ul className="flex items-center gap-6">
        <li>
          <Link href="/" className="hover:text-slate-400">
            Acceuil
          </Link>
        </li>
        <li>
          <Link href="/movies/new" className="hover:text-slate-400">
            ajouter un filme
          </Link>
        </li>
      </ul>
    </nav>
  );
}
