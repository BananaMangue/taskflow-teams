import { NavLink } from 'react-router';

function linkClass({ isActive }: { isActive: boolean }): string {
  return `rounded px-3 py-1.5 text-sm font-medium ${
    isActive ? 'bg-white/20' : 'hover:bg-white/10'
  }`;
}

export function Header() {
  return (
    <header className="flex items-center justify-between bg-indigo-700 px-6 py-4 text-white">
      <p className="text-xl font-bold">TaskFlow Teams</p>
      <nav className="flex gap-2" aria-label="Navigation principale">
        <NavLink to="/projects" className={linkClass}>
          Projets
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          À propos
        </NavLink>
      </nav>
    </header>
  );
}