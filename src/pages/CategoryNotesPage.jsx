import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import client, { apiError, imageUrl } from '../api/client.js';
import { useAuth } from '../auth/AuthContext.jsx';

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export default function CategoryNotesPage() {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const [notes, setNotes] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      try {
        const { data } = await client.get('/notes', { params: { categoryId: id } });
        if (cancelled) return;
        setNotes(data);
        if (data.length > 0) setCategoryName(data[0].categoryName);
        else {
          // empty category - look up its name
          const cats = (await client.get('/categories')).data;
          const cat = cats.find((c) => String(c.id) === String(id));
          setCategoryName(cat ? cat.name : 'Category');
        }
      } catch (err) {
        if (!cancelled) setError(apiError(err, 'Failed to load notes'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id]);

  const deleteNote = async (noteId) => {
    if (!confirm('Delete this entry permanently?')) return;
    try {
      await client.delete(`/notes/${noteId}`);
      setNotes(notes.filter((n) => n.id !== noteId));
    } catch (err) {
      alert(apiError(err, 'Failed to delete'));
    }
  };

  return (
    <article>
      <header className="max-w-prose mb-12">
        <Link to="/" className="label hover:text-ink inline-block mb-4">
          ← Back to categories
        </Link>
        <p className="label mb-3">Volume</p>
        <h1 className="font-serif text-6xl leading-tight mb-3">
          {categoryName || '…'}
        </h1>
        <p className="font-mono text-[11px] text-ink-faint uppercase tracking-marg">
          {notes.length} {notes.length === 1 ? 'entry' : 'entries'}
        </p>
      </header>

      {loading && <p className="text-ink-faint italic">Loading entries…</p>}
      {error && <p className="font-mono text-xs text-rust">{error}</p>}

      {!loading && !error && notes.length === 0 && (
        <div className="surface px-8 py-12 text-center max-w-prose">
          <p className="font-serif italic text-2xl text-ink-soft mb-3">Nothing here yet.</p>
          {isAdmin ? (
            <Link to="/notes/new" className="btn-ghost mt-4">
              Write the first entry
            </Link>
          ) : (
            <p className="text-ink-faint">Check back soon.</p>
          )}
        </div>
      )}

      <div className="space-y-16">
        {notes.map((n, i) => (
          <section key={n.id} className="max-w-prose">
            <div className="flex items-baseline justify-between gap-4 mb-4 pb-3 border-b border-cream-300">
              <p className="font-mono text-[10px] uppercase tracking-marg text-ink-faint">
                Entry № {String(notes.length - i).padStart(3, '0')} · {formatDate(n.createdAt)}
              </p>
              {isAdmin && (
                <button
                  onClick={() => deleteNote(n.id)}
                  className="font-mono text-[10px] uppercase tracking-marg text-ink-faint hover:text-rust"
                  title="Delete entry"
                >
                  Delete
                </button>
              )}
            </div>

            <h2 className="font-serif text-3xl leading-snug mb-5">
              {n.question}
            </h2>

            <div className="font-serif text-lg leading-relaxed text-ink whitespace-pre-wrap">
              {n.answer}
            </div>

            {n.images && n.images.length > 0 && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {n.images.map((img) => (
                  <figure key={img.id} className="surface p-2">
                    <img
                      src={imageUrl(img.url)}
                      alt={img.fileName || 'illustration'}
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                    {img.fileName && (
                      <figcaption className="font-mono text-[10px] uppercase tracking-marg text-ink-faint pt-2 px-1">
                        Fig. {img.fileName}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
