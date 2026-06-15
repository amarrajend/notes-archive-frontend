import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import client, { apiError } from '../api/client.js';

export default function NewNotePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCategoryId = searchParams.get('category') || '';

  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await client.get('/categories');
        setCategories(data);
        if (!categoryId && data.length > 0) setCategoryId(String(data[0].id));
      } catch (err) {
        setError(apiError(err, 'Failed to load categories'));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('categoryId', categoryId);
      fd.append('question', question);
      fd.append('answer', answer);
      for (const f of files) fd.append('images', f);

      const { data } = await client.post('/notes', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate(`/categories/${data.categoryId}`);
    } catch (err) {
      setError(apiError(err, 'Failed to save note'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-prose">
      <p className="label mb-3">Composition</p>
      <h1 className="font-serif text-5xl leading-tight mb-3">
        Write a <span className="italic">new entry</span>
      </h1>
      <p className="text-ink-soft mb-10">
        Pose a question, then explain it. Add illustrations if they clarify.
      </p>

      <form onSubmit={submit} className="space-y-7">
        <div>
          <label className="label block mb-2">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="field"
            required
          >
            {categories.length === 0 && <option value="">Loading…</option>}
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label block mb-2">Question</label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What is java.util.ArrayList?"
            className="field text-lg"
            required
            maxLength={500}
          />
        </div>

        <div>
          <label className="label block mb-2">Notes</label>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="A brief explanation. Include examples where helpful…"
            className="field min-h-[16rem] leading-relaxed text-base"
            required
          />
          <p className="font-mono text-[10px] text-ink-faint mt-1.5">
            Plain text. Line breaks are preserved when displayed.
          </p>
        </div>

        <div>
          <label className="label block mb-2">Illustrations</label>
          <input
            type="file"
            accept="image/png,image/jpeg,image/gif,image/webp"
            multiple
            onChange={(e) => setFiles(Array.from(e.target.files || []))}
            className="block w-full text-sm text-ink-soft
                       file:mr-4 file:py-2 file:px-4
                       file:border file:border-ink/30
                       file:font-mono file:text-[11px] file:uppercase file:tracking-marg
                       file:bg-cream-100 file:text-ink
                       hover:file:bg-ink hover:file:text-cream-100 hover:file:border-ink
                       file:transition-colors file:cursor-pointer"
          />
          {files.length > 0 && (
            <ul className="mt-3 font-mono text-[11px] text-ink-soft space-y-1">
              {files.map((f, i) => (
                <li key={i}>
                  <span className="text-ink-faint">Fig. {i + 1} —</span> {f.name}{' '}
                  <span className="text-ink-faint">({(f.size / 1024).toFixed(0)} kB)</span>
                </li>
              ))}
            </ul>
          )}
          <p className="font-mono text-[10px] text-ink-faint mt-2">
            PNG, JPEG, GIF, or WebP. Max 5 MB each.
          </p>
        </div>

        {error && <p className="font-mono text-xs text-rust">{error}</p>}

        <div className="flex gap-3 pt-4 border-t border-cream-300">
          <button type="button" onClick={() => navigate(-1)} className="btn-ghost">
            Cancel
          </button>
          <button type="submit" className="btn-primary flex-1" disabled={busy}>
            {busy ? 'Saving…' : 'Publish entry'}
          </button>
        </div>
      </form>
    </div>
  );
}
