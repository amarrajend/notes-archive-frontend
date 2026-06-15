import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client, { apiError } from '../api/client.js';
import { useAuth } from '../auth/AuthContext.jsx';

export default function HomePage() {
  const { user, isAdmin } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await client.get('/categories');
        if (!cancelled) setCategories(data);
      } catch (err) {
        if (!cancelled) setError(apiError(err, 'Failed to load categories'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <div>
      <section className="max-w-prose">
        <p className="label mb-3">The archive</p>
        <h1 className="font-serif text-6xl leading-[1.05] mb-5">
          Good evening,{' '}
          <span className="italic">{user.name.split(' ')[0]}</span>.
        </h1>
        <p className="text-ink-soft text-lg leading-relaxed">
          {isAdmin
            ? 'Pick a category to read, or write a new entry from the menu above.'
            : 'A handful of categories below. Pick one to read what has been written.'}
        </p>
      </section>

      <div className="divider my-14" />

      <section>
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="label">§ Categories</h2>
          <span className="font-mono text-[10px] text-ink-faint uppercase tracking-marg">
            {categories.length} {categories.length === 1 ? 'volume' : 'volumes'}
          </span>
        </div>

        {loading && <p className="text-ink-faint italic">Loading the shelves…</p>}
        {error && <p className="font-mono text-xs text-rust">{error}</p>}

        {!loading && !error && (
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-cream-300 border border-cream-300">
            {categories.map((c, i) => (
              <li key={c.id}>
                <Link
                  to={`/categories/${c.id}`}
                  className="group block bg-cream-50 hover:bg-cream-100 px-6 py-8 h-full transition-colors"
                >
                  <p className="font-mono text-[10px] uppercase tracking-marg text-ink-faint mb-3">
                    Vol. {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-serif text-3xl group-hover:italic group-hover:text-rust transition-all">
                    {c.name}
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-marg text-ink-faint mt-4 group-hover:text-ink transition-colors">
                    Read →
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
