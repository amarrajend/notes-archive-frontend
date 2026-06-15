import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function Layout({ children }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-cream-300 bg-cream-100/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-page mx-auto px-6 py-5 flex items-baseline justify-between gap-6">
          <Link to="/" className="group">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl italic">Learnings</span>
              <span className="font-mono text-[10px] uppercase tracking-marg text-ink-faint hidden sm:inline">
                a notes archive
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-marg">
            {isAuthenticated && (
              <>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    isActive ? 'text-ink border-b border-ink pb-0.5' : 'text-ink-soft hover:text-ink'
                  }
                >
                  Categories
                </NavLink>
                {isAdmin && (
                  <NavLink
                    to="/notes/new"
                    className={({ isActive }) =>
                      isActive ? 'text-ink border-b border-ink pb-0.5' : 'text-ink-soft hover:text-ink'
                    }
                  >
                    Write
                  </NavLink>
                )}
                <span className="hidden md:inline text-ink-faint normal-case tracking-normal font-serif italic">
                  {user.name}
                  {isAdmin && <span className="text-rust ml-2">·admin</span>}
                </span>
                <button onClick={onLogout} className="text-ink-soft hover:text-ink">
                  Sign out
                </button>
              </>
            )}
            {!isAuthenticated && (
              <>
                <NavLink to="/login" className="text-ink-soft hover:text-ink">
                  Sign in
                </NavLink>
                <NavLink to="/register" className="text-ink hover:text-rust">
                  Register
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-page mx-auto w-full px-6 py-12 page-enter">
        {children}
      </main>

      <footer className="border-t border-cream-300 mt-16">
        <div className="max-w-page mx-auto px-6 py-6 flex justify-between items-center text-ink-faint font-mono text-[10px] uppercase tracking-marg">
          <span>Learnings.com</span>
          <span>An archive · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
