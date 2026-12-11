import { useEffect, useRef, useState } from "react";
import { categories, filterPosts, makeDraft, samplePosts } from "./posts.mjs";
import "./demo.css";

const emptyDraft = { title: "", category: "Writing", body: "" };

export default function Demo() {
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [isWriting, setWriting] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);
  const [error, setError] = useState("");
  const visible = filterPosts(samplePosts, query, category);
  const heading = useRef(null);
  const view = active ? active.id : isWriting ? "compose" : "browse";

  useEffect(() => {
    if (view !== "browse") heading.current?.focus();
  }, [view]);

  function preview(event) {
    event.preventDefault();
    const result = makeDraft(draft);
    if (result.error) return setError(result.error);
    setError("");
    setActive(result.draft);
    setWriting(false);
  }

  function browse() {
    setActive(null);
    setWriting(false);
  }

  return (
    <div className="journal">
      <header className="journal-bar">
        <button className="journal-brand" onClick={browse}>Blogger&apos;s Log<span>.</span></button>
        <button className="journal-button" onClick={() => { setWriting(true); setActive(null); }}>Write a sample post</button>
      </header>
      <main className="journal-main">
        {active ? (
          <article className="journal-article">
            <button className="journal-back" onClick={active.id === "draft" ? () => { setActive(null); setWriting(true); } : browse}>
              {active.id === "draft" ? "← Back to draft" : "← Back to articles"}
            </button>
            <p className="journal-label">{active.category}</p>
            <h1 ref={heading} tabIndex={-1}>{active.title}</h1>
            <p className="journal-muted">{active.author} · {active.time}</p>
            {active.paragraphs.map((text, index) => <p className="journal-paragraph" key={index}>{text}</p>)}
          </article>
        ) : isWriting ? (
          <section className="journal-article">
            <button className="journal-back" onClick={browse}>← Back to articles</button>
            <p className="journal-label">Writer&apos;s desk</p>
            <h1 ref={heading} tabIndex={-1}>Try a draft</h1>
            <p className="journal-muted">Use fictional text only. This draft stays in this tab and is never posted or saved.</p>
            <form className="journal-form" onSubmit={preview}>
              <label>Title<input required maxLength={80} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
              <label>Category<select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label>Article text<textarea required rows={7} maxLength={2400} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} /></label>
              {error && <p role="alert">{error}</p>}
              <button className="journal-button" type="submit">Preview draft</button>
            </form>
          </section>
        ) : (
          <>
            <section className="journal-intro">
              <p className="journal-label">Portfolio demo · No account needed</p>
              <h1>A little room<br />for good reads.</h1>
              <p className="journal-muted">Explore the sample journal or try your own fictional draft. Nothing here is published.</p>
            </section>
            <section aria-label="Sample articles">
              <div className="journal-tools">
                <label htmlFor="journal-search">Find an article</label>
                <input id="journal-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search titles or topics…" />
                <div className="journal-filters" aria-label="Categories">
                  {["", ...categories].map((name) => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name || "All topics"}</button>)}
                </div>
              </div>
              <p role="status" className="journal-muted">{visible.length} {visible.length === 1 ? "article" : "articles"}</p>
              <div className="journal-cards">
                {visible.map((post) => (
                  <article className="journal-card" key={post.id}>
                    <p className="journal-label">{post.category}</p>
                    <h2><button onClick={() => setActive(post)}>{post.title}</button></h2>
                    <p>{post.summary}</p>
                    <p className="journal-muted">{post.time}</p>
                  </article>
                ))}
              </div>
              {visible.length === 0 && <p>No sample articles match. Try a different word or topic.</p>}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
