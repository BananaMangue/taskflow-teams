import { NavLink } from 'react-router';
import { useAuth } from '../auth/useAuth';
import { useTheme } from '../theme/useTheme';

function linkClass({ isActive }: { isActive: boolean }): string {
  return `rounded px-3 py-1.5 text-sm font-medium ${
    isActive ? 'bg-white/20' : 'hover:bg-white/10'
  }`;
}

export function Header() {
  const { state, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 bg-indigo-700 px-6 py-4 text-white">
      <p className="text-xl font-bold">TaskFlow Teams</p>
      <div className="flex flex-wrap items-center gap-3">
        <nav className="flex gap-2" aria-label="Navigation principale">
          <NavLink to="/projects" className={linkClass}>
            Projets
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            À propos
          </NavLink>
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded px-3 py-1.5 text-sm font-medium hover:bg-white/10"
        >
          {theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
        </button>
        {state.status === 'authenticated' && (
          <>
            <span className="text-sm">{state.user.name}</span>
            <button
              type="button"
              onClick={logout}
              className="rounded bg-white/20 px-3 py-1.5 text-sm font-medium hover:bg-white/30"
            >
              Déconnexion
            </button>
          </>
        )}
      </div>
    </header>
  );
}